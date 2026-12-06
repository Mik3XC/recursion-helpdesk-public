"""Dispatch one signed, catalog-allowlisted Recursion observation request."""

import datetime
import hashlib
import hmac
import json
import os
import pathlib
import re

import salt.client


__virtualname__ = "recursion_intent"

CATALOG_PATH = pathlib.Path("/etc/recursion/intents.v1.json")
REQUEST_ROOT = pathlib.Path("/var/lib/recursion/requests")
REQUEST_REF_PATTERN = re.compile(r"^[0-9a-fA-F-]{36}$")


def __virtual__():
    return __virtualname__


def _canonical_json(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":")).encode("utf-8")


def _parse_expiry(value):
    return datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))


def dispatch(request_ref):
    """Validate an opaque request and apply one static read-only state to one minion."""
    if not isinstance(request_ref, str) or not REQUEST_REF_PATTERN.fullmatch(request_ref):
        return {"ok": False, "status": "rejected", "reason": "invalid_request_ref"}

    key = os.environ.get("RECURSION_REQUEST_HMAC_KEY", "").encode("utf-8")
    if len(key) < 32:
        return {"ok": False, "status": "rejected", "reason": "signing_key_unavailable"}

    request_path = REQUEST_ROOT / f"{request_ref}.json"
    try:
        envelope = json.loads(request_path.read_text(encoding="utf-8"))
        catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"ok": False, "status": "rejected", "reason": "request_or_catalog_unreadable"}

    body = envelope.get("body")
    supplied_signature = envelope.get("signature", "")
    if not isinstance(body, dict) or not isinstance(supplied_signature, str):
        return {"ok": False, "status": "rejected", "reason": "invalid_envelope"}

    expected_signature = hmac.new(key, _canonical_json(body), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(supplied_signature, expected_signature):
        return {"ok": False, "status": "rejected", "reason": "signature_mismatch"}

    if body.get("request_ref") != request_ref:
        return {"ok": False, "status": "rejected", "reason": "request_ref_mismatch"}

    try:
        expires_at = _parse_expiry(body["expires_at"])
    except (KeyError, TypeError, ValueError):
        return {"ok": False, "status": "rejected", "reason": "invalid_expiry"}
    if expires_at <= datetime.datetime.now(datetime.timezone.utc):
        return {"ok": False, "status": "rejected", "reason": "request_expired"}

    intent = catalog.get("intents", {}).get(body.get("intent_id"))
    if not intent or not intent.get("enabled") or intent.get("risk") != "read-only":
        return {"ok": False, "status": "rejected", "reason": "intent_not_enabled"}

    minion_id = body.get("minion_id")
    state_name = intent.get("state")
    if not isinstance(minion_id, str) or not minion_id or not isinstance(state_name, str):
        return {"ok": False, "status": "rejected", "reason": "invalid_dispatch_parameters"}

    client = salt.client.LocalClient()
    result = client.cmd(
        [minion_id],
        "state.apply",
        [state_name],
        tgt_type="list",
        timeout=int(intent.get("timeout_seconds", 120)),
    )
    return {
        "ok": bool(result),
        "status": "returned_unverified" if result else "no_return",
        "request_ref": request_ref,
        "intent_id": body["intent_id"],
        "minion_id": minion_id,
        "result": result,
    }
