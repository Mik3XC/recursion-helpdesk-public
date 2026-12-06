# Salt laboratory source

This directory is a disconnected, non-production reference implementation for Recursion's catalog-driven Windows observation flow. It contains no tenant credentials, customer identifiers, live endpoints, or remote-access configuration.

The enabled catalog entries are read-only. An event carries only an opaque `request_ref`; the master runner opens the corresponding signed request from a directory outside the Salt file roots, verifies its HMAC and expiry, resolves one allowlisted intent, and targets one exact minion ID. The browser never chooses a Salt function, state name, target expression, or command.

## File-root mapping

For a lab Salt master, mount or copy:

- `infra/salt/states` to `/srv/salt`
- `infra/salt/master/reactor` to `/srv/reactor`
- `infra/salt/master/runners` to the master's extension-modules runner directory
- `catalog/salt/intents.v1.json` to `/etc/recursion/intents.v1.json`

Create `/var/lib/recursion/requests` as a master-only directory. Set `RECURSION_REQUEST_HMAC_KEY` in the master process environment through an external secret manager. Do not put the key in Pillar, an event, a request file, a browser bundle, or this repository.

## Signed request envelope

The runner expects `<request_ref>.json` containing:

```json
{
  "body": {
    "request_ref": "018f23d0-98d3-7c2e-9f39-7ee31e7c2a11",
    "intent_id": "observe.windows.endpoint-baseline.v1",
    "minion_id": "lab-win-001",
    "expires_at": "2030-01-01T00:00:00Z"
  },
  "signature": "lowercase-hex-hmac-sha256-of-canonical-body"
}
```

The result from Salt is evidence, not proof of remediation. A separate verifier must interpret and attest outcomes before a ticket can be marked resolved.

## Deliberate limits

- No live Graph, Azure, Intune, Microsoft 365, RMM, phone, identity, or tenant connectors.
- No secrets or production Pillar examples.
- No write-capable or wildcard targeting intents.
- No claim that the UI simulation is an authorization boundary.

Railway does not receive this directory. The root `.dockerignore` is deny-all with a frontend-only allowlist, and the Dockerfile copies only the Vite application plus the Node static server.
