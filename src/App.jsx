import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowsClockwise,
  Buildings,
  Check,
  CheckCircle,
  CheckSquare,
  ChatsCircle,
  CircleNotch,
  CloudCheck,
  ClockCounterClockwise,
  CreditCard,
  FlowArrow,
  GearSix,
  GlobeHemisphereWest,
  HardDrives,
  Key,
  LockKey,
  MapPin,
  PaperPlaneTilt,
  PhoneCall,
  RocketLaunch,
  ShieldChevron,
  ShieldCheck,
  Sparkle,
  Stack,
  User,
  WindowsLogo,
  Wrench,
  X,
} from "@phosphor-icons/react";

const outlookSteps = [
  { id: "identity", title: "Check identity session", lines: ["Checking Microsoft 365 sign-in status", "User: jordan@davislaw.example.com", "Session: found · MFA satisfied"], result: "identity session valid" },
  { id: "policy", title: "Compare device policy", lines: ["Evaluating device compliance and access policy", "Device: LAPTOP-JD7F3K2 · compliant", "Conditional Access: satisfied"], result: "no policy conflicts" },
  { id: "token", title: "Test token refresh", lines: ["Testing a reversible OAuth token refresh", "Authority: login.microsoftonline.com", "Scope: offline_access · Outlook.office.com"], result: "expired token found" },
];

function getScenario(value) {
  const normalized = value.toLowerCase();
  if (normalized.includes("printer") || normalized.includes("print")) {
    return {
      steps: [
        { id: "reachability", title: "Check printer reachability", lines: ["Checking the office network path", "Printer: FRONT-OFFICE-01 · reachable", "Queue: Davis Law Main"], result: "printer is online" },
        { id: "policy", title: "Compare print policy", lines: ["Evaluating assigned device and driver policy", "Driver: approved · current", "Access: user permitted"], result: "no policy conflicts" },
        { id: "spooler", title: "Test print service", lines: ["Testing a reversible spooler restart", "Queued jobs: preserved", "Device settings: unchanged"], result: "stalled print service found" },
      ],
      verdict: "Safe to restart the print service",
      rationale: "The printer is reachable and its driver policy is valid. Restarting the stalled print service is low risk and reversible.",
      resolution: "Print service restored. Queued jobs and device settings were preserved.",
    };
  }
  if (!normalized.includes("outlook") && !normalized.includes("sign in")) {
    return {
      steps: [
        { id: "signals", title: "Collect device signals", lines: ["Reading permitted health signals", "User session: active", "Device status: reachable"], result: "signals collected" },
        { id: "patterns", title: "Compare known failure patterns", lines: ["Checking verified resolution history", "Policy boundaries: respected", "Data-change risk: low"], result: "reversible path found" },
        { id: "repair", title: "Test reversible repair", lines: ["Testing the proposed action safely", "User data: preserved", "Rollback: available"], result: "repair validated" },
      ],
      verdict: "Safe to apply the reversible repair",
      rationale: "Device signals and policy checks passed. The proposed repair preserves user data and includes a tested rollback path.",
      resolution: "The simulated repair completed. User data and settings were preserved.",
    };
  }
  return {
    steps: outlookSteps,
    verdict: "Safe to refresh the sign-in token",
    rationale: "Identity is valid and the device policy is satisfied. The proposed token refresh is low risk and reversible.",
    resolution: "Outlook sign-in restored. No user data or settings were changed.",
  };
}

const models = [
  { name: "Sentinel", scope: "Identity & Access", score: 88, icon: ShieldCheck },
  { name: "PolicyGuard", scope: "Device & Policy", score: 82, icon: Stack },
  { name: "TokenProbe", scope: "Auth & Token Health", score: 85, icon: ArrowsClockwise },
];

function ModelRow({ model }) {
  const Icon = model.icon;
  return (
    <div className="model-row">
      <div className="model-heading">
        <span className="model-icon"><Icon size={28} weight="light" /></span>
        <span className="model-name-wrap"><strong>{model.name}</strong><span>{model.scope}</span></span>
        <strong className="score">{model.score}%</strong>
      </div>
      <div className="score-track" aria-label={`${model.score}% confidence`}><span style={{ width: `${model.score}%` }} /></div>
      <p className="assessment">Assessment: safe</p>
    </div>
  );
}

const signupPlans = [
  { id: "small", name: "Small Business 365", seats: "Microsoft 365", detail: "Essential Microsoft 365 support" },
  { id: "micro", name: "Micro Corp", seats: "25 seats", detail: "Autonomous support for a small team" },
  { id: "enterprise", name: "Enterprise", seats: "50 or 100 seats", detail: "Hybrid infrastructure coverage" },
  { id: "recursion", name: "Recursion", seats: "500 seats", detail: "Full operational coverage" },
];

const deploymentLabels = [
  "Tenant boundary verified",
  "Microsoft billing route confirmed",
  "Support policy workspace created",
  "Autonomous deployment prepared",
];

const proactiveActivity = [
  {
    time: "6:42 AM",
    title: "Print service recovered",
    asset: "FRONT-OFFICE-01 · Main office",
    detail: "The print service stalled across 2 checks. Its preauthorized recovery pack restarted only that service and an independent print-path check passed.",
    workflow: "service/print-spooler-recover.sls",
    avoided: true,
  },
  {
    time: "9:18 AM",
    title: "ISP path degradation verified",
    asset: "WAN-01 · Main office",
    detail: "Packet loss crossed 60% on one path. The backup stayed ready and an operator review opened; no route change was made.",
    workflow: "network/verify-path-health.sls",
    avoided: false,
  },
  {
    time: "8:44 AM",
    title: "Client portal check verified",
    asset: "portal.davislaw.example.com",
    detail: "A single regional check failed. Confirmation probes passed, so no change was made.",
    workflow: "web/verify-availability.sls",
    avoided: false,
  },
  {
    time: "7:06 AM",
    title: "Login anomaly opened for review",
    asset: "Microsoft 365 · Jordan Davis",
    detail: "An unfamiliar sign-in was correlated with identity signals. Access remained unchanged and an administrator review was opened.",
    workflow: "identity/collect-evidence.sls",
    avoided: false,
  },
];

const proactivePolicies = [
  {
    signal: "ISP reachability",
    threshold: "3 of 5 probes fail · 2 paths",
    workflow: "network/verify-path-health.sls",
    mode: "Evidence only",
    state: "Healthy",
  },
  {
    signal: "Critical service stopped",
    threshold: "2 failures within 90 seconds",
    workflow: "service/recover-guarded.sls",
    mode: "Approval required",
    state: "1 review",
  },
  {
    signal: "Website unavailable",
    threshold: "3 checks · 2 regions",
    workflow: "web/verify-availability.sls",
    mode: "Evidence only",
    state: "Healthy",
  },
  {
    signal: "Login anomaly",
    threshold: "Risk + device + location signals",
    workflow: "identity/collect-evidence.sls",
    mode: "Approval required",
    state: "1 review",
  },
];

const technicianCases = [
  {
    id: "INC-4821",
    priority: "P2",
    title: "My server is down: FILESERV",
    tenant: "Davis Law",
    tenantId: "TENANT-DL-0001",
    site: "Main office",
    asset: "FILESERV",
    assetId: "AST-DL-0042",
    platform: "Windows Server 2022",
    status: "Evidence ready",
    age: "08m",
    summary: "Known paid Minion path is responding. Guest reachability is established; Windows service evidence is ready for technician review.",
    minion: "Responded 18 sec ago",
    fingerprint: "…7C:41",
    entitlement: "Salt managed + Windows diagnostics",
    authority: "Diagnostic only",
    packageAuthority: "Microsoft Intune · company catalog",
    controlPlane: "Brokered Salt path",
    controlBinding: "Bound Windows Minion · key …7C:41",
    diagnosticProfile: "Windows Read-Only Core v3",
    wmiAllowlist: "root\\cimv2 · Win32_Service · Name, State, StartMode, ExitCode · methods disabled",
    scanObservations: 6,
    planeSteps: ["Typed technician intent", "Server-side tenant + asset lock", "Asynchronous Salt job", "Filtered evidence return", "Independent verifier"],
    boundaryNote: "Browser input cannot supply Salt targets, functions, state names, shell commands, tokens, or event payloads.",
    actions: [
      { id: "presence", label: "Verify guest presence", intent: "PRESENCE_VERIFY v1", detail: "Read-only. The broker maps this intent server-side to the approved Salt test.ping check.", approval: false, kind: "read_only" },
      { id: "service", label: "Collect service health", intent: "WINDOWS_SERVICE_HEALTH v2", detail: "Scoped WMI/CIM read using approved classes and properties; methods disabled.", approval: false, kind: "read_only" },
      { id: "recover", label: "Prepare guarded service recovery", intent: "SERVICE_RECOVER_GUARDED v1.8", detail: "Creates a time-bounded approval request. It does not restart a service.", approval: true, kind: "change_approval" },
    ],
  },
  {
    id: "INC-4822",
    priority: "P3",
    title: "WEST-LT-22 stopped reporting",
    tenant: "Davis Law",
    tenantId: "TENANT-DL-0001",
    site: "West office",
    asset: "WEST-LT-22",
    assetId: "AST-DL-0077",
    platform: "Windows 11 Pro",
    status: "Visibility interrupted",
    age: "04m",
    summary: "The bound Minion and site relay are both silent. Device-down status is not inferred from missing visibility.",
    minion: "Silent 74 sec · inconclusive",
    fingerprint: "…19:AE",
    entitlement: "Salt managed + endpoint support",
    authority: "Read-only diagnosis",
    packageAuthority: "Microsoft Intune · company catalog",
    controlPlane: "Endpoint + site-relay evidence broker",
    controlBinding: "Bound endpoint …19:AE · enrolled West relay",
    diagnosticProfile: "Presence & relay evidence v1",
    scanObservations: 2,
    planeSteps: ["Typed technician intent", "Server-side tenant + asset lock", "Independent endpoint or relay path", "Filtered evidence return", "Technician decision"],
    boundaryNote: "Relay checks do not depend on the silent endpoint. Browser input cannot supply Salt targets, relay endpoints, functions, commands, tokens, or event payloads.",
    actions: [
      { id: "relay", label: "Verify site relay", intent: "SITE_RELAY_VERIFY v1", detail: "Checks the independent outbound management path without changing the endpoint.", approval: false, kind: "read_only" },
      { id: "last-seen", label: "Compare last-known telemetry", intent: "ENDPOINT_LAST_SEEN v1", detail: "Reads normalized inventory and presence evidence only.", approval: false, kind: "read_only" },
      { id: "handoff", label: "Prepare connectivity handoff", intent: "CONNECTIVITY_HANDOFF v1", detail: "Packages evidence for a technician; no remote session is opened.", approval: true, kind: "support_handoff" },
    ],
  },
  {
    id: "INC-4818",
    priority: "REVIEW",
    title: "Unfamiliar Microsoft 365 sign-in",
    tenant: "Davis Law",
    tenantId: "TENANT-DL-0001",
    site: "Remote team",
    asset: "M365 · Jordan Davis",
    assetId: "ID-DL-0014",
    platform: "Microsoft 365",
    status: "Evidence only",
    age: "03h",
    summary: "Identity evidence is correlated for an administrator. No account containment is permitted from one signal.",
    minion: "Managed device binding verified",
    fingerprint: "Device …A8:20",
    entitlement: "Microsoft 365 + identity review",
    authority: "Evidence only",
    packageAuthority: "Not in this case scope",
    controlPlane: "Tenant-authorized Microsoft connector",
    controlBinding: "Davis Law tenant consent · device …A8:20",
    diagnosticProfile: "Identity evidence profile v2",
    scanObservations: 4,
    planeSteps: ["Typed review intent", "Tenant consent + user scope", "Provider evidence request", "Sanitized evidence return", "Tenant-admin decision"],
    boundaryNote: "The browser cannot supply provider endpoints, Graph scopes, tokens, or account mutations. Access remains unchanged until a separate tenant-admin action.",
    actions: [
      { id: "identity", label: "Open identity evidence", intent: "IDENTITY_EVIDENCE_VIEW v1", detail: "Displays sanitized provider evidence and the managed-device binding.", approval: false, kind: "read_only" },
      { id: "device", label: "Verify device association", intent: "DEVICE_BINDING_VERIFY v1", detail: "Read-only comparison against approved tenant inventory.", approval: false, kind: "read_only" },
      { id: "admin", label: "Request tenant-admin review", intent: "IDENTITY_ADMIN_REVIEW v1", detail: "Creates a review request; access remains unchanged.", approval: true, kind: "review_request" },
    ],
  },
  {
    id: "INC-4824",
    priority: "P3",
    title: "Main-office printer fleet appears offline",
    tenant: "Davis Law",
    tenantId: "TENANT-DL-0001",
    site: "Main office",
    asset: "Main office printer fleet",
    assetId: "FLEET-DL-PRN-01",
    platform: "Windows print server + site relay",
    status: "Shared print path under review",
    age: "12m",
    summary: "Eight server-side queues report offline while eleven enrolled endpoints remain independently reachable. Hardware health is not inferred without an approved vendor connector.",
    minion: "PRINTSRV-01 responding · fleet visibility partial",
    fingerprint: "Fleet snapshot …PRN-01",
    entitlement: "Managed print-path diagnostics",
    authority: "Read-only fleet evidence",
    packageAuthority: "Microsoft Intune · company driver catalog",
    controlPlane: "Print-server + site-relay evidence broker",
    controlBinding: "12 enrolled printer objects + PRINTSRV-01",
    diagnosticProfile: "Print Path Evidence v1",
    wmiAllowlist: "root\\cimv2 · Win32_Printer / Win32_Service · approved properties · methods disabled",
    scanObservations: 12,
    planeSteps: ["Typed fleet evidence intent", "Server-resolved enrolled membership", "Print-server + relay comparison", "Filtered read-only return", "Technician or vendor decision"],
    boundaryNote: "KFS partner/API access is not assumed. Lexmark CFM access, tenant entitlement, and write capabilities must be validated before connection; device credentials never enter the browser.",
    actions: [
      { id: "queue-snapshot", label: "Collect queue snapshot", intent: "PRINT_QUEUE_SNAPSHOT v1", detail: "Reads approved print-queue and spooler properties on PRINTSRV-01; methods remain disabled.", approval: false, kind: "read_only" },
      { id: "fleet-compare", label: "Compare endpoint reachability", intent: "PRINT_ENDPOINT_REACHABILITY_COMPARE v1", detail: "Compares already enrolled endpoints through the site relay without changing printer configuration.", approval: false, kind: "read_only" },
      { id: "spooler", label: "Prepare one-service recovery", intent: "PRINT_SPOOLER_RECOVERY_APPROVAL v1", detail: "Prepares an approval for the Windows Spooler on PRINTSRV-01 only; no printer firmware, settings, or panel action.", approval: true, kind: "change_approval" },
    ],
  },
  {
    id: "REC-3041",
    priority: "P3",
    title: "Recover deleted Excel file",
    tenant: "Davis Law",
    tenantId: "TENANT-DL-0001",
    site: "Main office",
    asset: "Client-Matter-Status.xlsx",
    assetId: "FILE-DL-3041",
    platform: "OneDrive + Veeam",
    status: "Safe copy ready",
    age: "22m",
    summary: "Document-only recovery. Production is normal and this case has no shutdown, failover, or disaster-recovery authority.",
    minion: "Not required for provider-native restore",
    fingerprint: "Case boundary …3041",
    entitlement: "File recovery",
    authority: "File Recovery Only",
    packageAuthority: "Not applicable",
    controlPlane: "Provider-native recovery broker",
    controlBinding: "REC-3041 · file owner and source bound",
    diagnosticProfile: "Safe-copy verification v1",
    scanObservations: 5,
    planeSteps: ["Typed recovery intent", "Owner + source binding", "Provider-native lookup", "Isolated safe-copy verification", "Owner confirmation"],
    boundaryNote: "The browser cannot choose arbitrary paths, credentials, transports, or overwrite behavior. Provider-native restore and safe-copy staging remain mandatory.",
    actions: [
      { id: "points", label: "Verify recovery points", intent: "FILE_POINTS_VERIFY v1", detail: "Reads approved provider metadata; the original file remains unchanged.", approval: false, kind: "read_only" },
      { id: "copy", label: "Verify staged copy", intent: "FILE_COPY_VERIFY v1", detail: "Checks openability, hash, malware status, ownership, and permissions.", approval: false, kind: "read_only" },
      { id: "specialist", label: "Request recovery specialist", intent: "FILE_SPECIALIST_HANDOFF v1", detail: "Hands off only this P3 document case; no P1 or DR authority is added.", approval: true, kind: "specialist_handoff" },
    ],
  },
];

const technicianTimelines = {
  "INC-4821": [
    { time: "10:31:02", title: "Case received", detail: "“My server is down: FILESERV” normalized as a P2 workload incident.", evidence: "INTAKE-882 · customer report retained", state: "recorded" },
    { time: "10:31:07", title: "Asset and tenant bound", detail: "Davis Law · Main office · FILESERV · AST-DL-0042.", evidence: "Asset identity and ownership match", state: "verified" },
    { time: "10:31:12", title: "JIT scope verified", detail: "Taylor Ng · one asset · diagnostic-only grant · expires 11:15 AM.", evidence: "SCOPE-771 · append-only audit", state: "verified" },
    { time: "10:31:16", title: "Presence check accepted", detail: "Typed intent PRESENCE_VERIFY v1 · target snapshot 1.", evidence: "JOB-7804 · broker accepted", state: "accepted" },
    { time: "10:31:18", title: "Minion responded", detail: "Guest is reachable. A silent response would have remained inconclusive.", evidence: "Filtered return · 18 ms · no mutation", state: "verified" },
    { time: "10:31:24", title: "Windows service evidence collected", detail: "Read-only WMI/CIM profile found the File Server service stopped with automatic start mode.", evidence: "JOB-7805 · methods disabled", state: "verified" },
    { time: "10:31:32", title: "Recovery recommendation prepared", detail: "SERVICE_RECOVER_GUARDED v1.8 is scoped to one service on one asset.", evidence: "Approval expires in 15 minutes", state: "attention", actionLabel: "Request service approval", actionId: "recover" },
    { time: "Pending", title: "Independent verification", detail: "Service state and site-relay client check must pass, then stabilize for 30 seconds.", evidence: "No verified result until both checks pass", state: "pending" },
  ],
  "INC-4822": [
    { time: "10:35:04", title: "Visibility case opened", detail: "WEST-LT-22 stopped reporting; no device-down conclusion was made.", evidence: "PRESENCE-129 · normalized", state: "recorded" },
    { time: "10:35:10", title: "Asset binding verified", detail: "The enrolled Minion identity and immutable endpoint record match.", evidence: "AST-DL-0077 · key …19:AE", state: "verified" },
    { time: "10:35:18", title: "Independent path also silent", detail: "The West office relay has not checked in; endpoint status remains inconclusive.", evidence: "RELAY-WEST-01 · visibility interrupted", state: "attention" },
    { time: "Pending", title: "Relay verification", detail: "A read-only connectivity check is ready for technician dispatch.", evidence: "SITE_RELAY_VERIFY v1", state: "pending", pendingIntent: "SITE_RELAY_VERIFY v1", actionLabel: "Run read-only relay check", actionId: "relay" },
  ],
  "INC-4818": [
    { time: "07:06:19", title: "Identity signal received", detail: "Provider risk, device, and location evidence were normalized for review.", evidence: "No account change", state: "recorded" },
    { time: "07:06:27", title: "Managed device bound", detail: "The sign-in maps to an enrolled, compliant device.", evidence: "DEVICE_BINDING_VERIFY v1", state: "verified" },
    { time: "07:06:34", title: "Administrator review prepared", detail: "Evidence is ready; containment cannot be inferred from one signal.", evidence: "Tenant-admin decision required", state: "attention", actionLabel: "Request tenant-admin review", actionId: "admin" },
  ],
  "INC-4824": [
    { time: "10:24:06", title: "Print-path case opened", detail: "Eight queues on PRINTSRV-01 reported offline; printer hardware state remains unknown.", evidence: "INC-4824 · customer-visible case", state: "recorded" },
    { time: "10:24:12", title: "Fleet membership resolved", detail: "The server bound twelve enrolled printer objects and PRINTSRV-01 to this read-only evidence scope.", evidence: "FLEET-DL-PRN-01 · immutable snapshot", state: "verified" },
    { time: "10:24:18", title: "Independent reachability compared", detail: "Eleven of twelve enrolled endpoints answered through the site relay.", evidence: "Relay return · no SNMP write · no device mutation", state: "verified" },
    { time: "10:24:26", title: "Print-server evidence returned", detail: "Spooler is running, with repeated queue errors in the approved Windows event scope.", evidence: "PRINT_QUEUE_SNAPSHOT v1 · methods disabled", state: "verified" },
    { time: "Pending", title: "Vendor telemetry decision", detail: "Use an approved manufacturer connector only after tenant entitlement and API contract validation.", evidence: "KFS / Lexmark CFM · connection not assumed", state: "attention", actionLabel: "Prepare one-service recovery", actionId: "spooler" },
  ],
  "REC-3041": [
    { time: "10:09:02", title: "P3 file case isolated", detail: "One deleted workbook; environment normal and no DR authority.", evidence: "REC-3041 · File Recovery Only", state: "recorded" },
    { time: "10:09:18", title: "Recovery sources searched", detail: "OneDrive versions, Veeam file-level recovery, and approved snapshots checked.", evidence: "Three recovery points found", state: "verified" },
    { time: "10:10:41", title: "Safe copy staged and verified", detail: "The original file was not overwritten.", evidence: "Malware scan passed · workbook opened in isolation · hash, owner, and ACL recorded", state: "verified" },
    { time: "Pending", title: "Owner confirmation", detail: "Customer confirmation is required before case closure.", evidence: "Production controls unchanged", state: "attention", actionLabel: "Request recovery specialist", actionId: "specialist" },
  ],
};

const technicianSignals = [
  { id: "fileserv-presence", tenantId: "TENANT-DL-0001", site: "main", asset: "FILESERV", assetId: "AST-DL-0042", signal: "Salt presence", observation: "Responding", source: "Bound Minion", corroboration: "Site relay reachable", confidence: "Verified", decision: "Guest reachable", next: "Collect service health", tone: "healthy", intent: "PRESENCE_VERIFY v1", evidence: "Immutable asset AST-DL-0042 · last return 18 seconds ago" },
  { id: "fileserv-service", tenantId: "TENANT-DL-0001", site: "main", asset: "FILESERV", assetId: "AST-DL-0042", signal: "File Server service", observation: "Stopped", source: "Scoped WMI/CIM read", corroboration: "Client check failed", confidence: "2 of 2", decision: "Recovery candidate", next: "Prepare guarded recovery", tone: "review", intent: "SERVICE_RECOVER_GUARDED v1.8", evidence: "Windows Read-Only Core v3 · Win32_Service: Name, State, StartMode, ExitCode · methods disabled" },
  { id: "fileserv-storage", tenantId: "TENANT-DL-0001", site: "main", asset: "FILESERV", assetId: "AST-DL-0042", signal: "Storage", observation: "No OS warning", source: "Logical-volume signal", corroboration: "BMC unavailable", confidence: "Partial", decision: "Do not infer drive health", next: "Infrastructure handoff", tone: "unknown", intent: "INFRA_EVIDENCE_HANDOFF v1", evidence: "No authorized iLO/iDRAC source is enrolled for this asset" },
  { id: "west-presence", tenantId: "TENANT-DL-0001", site: "west", asset: "WEST-LT-22", assetId: "AST-DL-0077", signal: "Minion presence", observation: "Silent 74 sec", source: "Bound Minion", corroboration: "Site relay also silent", confidence: "Inconclusive", decision: "Visibility interrupted", next: "Verify relay", tone: "unknown", intent: "SITE_RELAY_VERIFY v1", evidence: "Missing visibility is not proof that the endpoint is down" },
  { id: "wan-loss", tenantId: "TENANT-DL-0001", site: "main", asset: "WAN-01", assetId: "NET-DL-0001", signal: "Packet loss", observation: "4 / 5 · one vantage", source: "Main office relay", corroboration: "Independent path healthy", confidence: "Conflicting", decision: "Observe only", next: "Repeat read-only probes", tone: "review", intent: "WAN_PATH_VERIFY v1", evidence: "Route, firewall, and VPN changes require a separate scoped approval and guarded transaction" },
  { id: "web-linux", tenantId: "TENANT-DL-0001", site: "main", asset: "WEB-01", assetId: "AST-DL-0061", signal: "systemd service", observation: "Active", source: "Bound Linux Minion", corroboration: "External portal probe passed", confidence: "Verified", decision: "Healthy", next: "View service evidence", tone: "healthy", intent: "LINUX_SERVICE_HEALTH v1", evidence: "Read-only systemd properties · no shell or package action" },
  { id: "mac-presence", tenantId: "TENANT-DL-0001", site: "remote", asset: "MAC-JD04", assetId: "AST-DL-0082", signal: "Management presence", observation: "Responding", source: "Bound macOS Minion", corroboration: "MDM permission verified", confidence: "Verified", decision: "Device reachable", next: "Collect launchd health", tone: "healthy", intent: "MACOS_SERVICE_HEALTH v1", evidence: "Platform-specific consent and MDM policy remain authoritative" },
  { id: "fileserv-package", tenantId: "TENANT-DL-0001", site: "main", asset: "FILESERV", assetId: "AST-DL-0042", signal: "Package compliance", observation: "Compliant", source: "Company package manager", corroboration: "Catalog signature valid", confidence: "Verified", decision: "Observe only", next: "Open company catalog", tone: "healthy", intent: "PACKAGE_COMPLIANCE_VIEW v1", evidence: "Salt has no install, update, removal, or self-update authority" },
  { id: "m365-login", tenantId: "TENANT-DL-0001", site: "remote", asset: "M365 · Jordan Davis", assetId: "ID-DL-0014", signal: "Login anomaly", observation: "Risk signal present", source: "Identity provider", corroboration: "Managed device verified", confidence: "Review", decision: "Evidence only", next: "Admin identity review", tone: "review", intent: "IDENTITY_ADMIN_REVIEW v1", evidence: "No containment or account mutation from one signal" },
  { id: "print-queues", tenantId: "TENANT-DL-0001", site: "main", asset: "Main office printer fleet", assetId: "FLEET-DL-PRN-01", signal: "Server queue state", observation: "8 / 12 offline", source: "PRINTSRV-01", corroboration: "11 / 12 endpoints reachable", confidence: "Correlated", decision: "Shared path under review", next: "Collect queue snapshot", tone: "review", intent: "PRINT_QUEUE_SNAPSHOT v1", evidence: "Print-server observation only · printer hardware condition not inferred" },
  { id: "print-relay", tenantId: "TENANT-DL-0001", site: "main", asset: "Main office printer fleet", assetId: "FLEET-DL-PRN-01", signal: "Enrolled endpoint reachability", observation: "11 / 12 reachable", source: "Main office site relay", corroboration: "One endpoint silent", confidence: "Partial", decision: "Visibility mixed", next: "Compare endpoint reachability", tone: "unknown", intent: "PRINT_ENDPOINT_REACHABILITY_COMPARE v1", evidence: "Read-only comparison of already enrolled endpoints · no browser-provided IPs or credentials" },
  { id: "print-vendor", tenantId: "TENANT-DL-0001", site: "main", asset: "Main office printer fleet", assetId: "FLEET-DL-PRN-01", signal: "Vendor fleet telemetry", observation: "Not connected", source: "Provider registry", corroboration: "Contract review pending", confidence: "Unknown", decision: "Do not infer hardware health", next: "Validate vendor connector", tone: "unknown", intent: "PRINT_VENDOR_CONNECTOR_REVIEW v1", evidence: "Kyocera KFS partner/API access and Lexmark CFM tenant entitlement must be validated before connection" },
  { id: "file-copy", tenantId: "TENANT-DL-0001", site: "main", asset: "Client-Matter-Status.xlsx", assetId: "FILE-DL-3041", signal: "Safe-copy verification", observation: "Passed", source: "Provider-native recovery broker", corroboration: "Open + malware + hash + ACL", confidence: "Verified", decision: "Await owner confirmation", next: "Inspect specialist handoff", tone: "review", intent: "FILE_SPECIALIST_HANDOFF v1", evidence: "Verified safe copy only · original unchanged · no DR or P1 authority" },
];

const backofficeCustomers = [
  {
    id: "customer-davis",
    name: "Davis Law",
    tenantId: "TENANT-DL-0001",
    tier: "Enterprise 50 · Hybrid",
    health: "review",
    openCases: 5,
    sites: [
      {
        id: "site-davis-main",
        name: "Main office",
        location: "Seattle, WA",
        relay: "SEA-RELAY-01 · online",
        assets: [
          { id: "AST-DL-0042", name: "FILESERV", role: "File services", platform: "Windows", os: "Windows Server 2022", status: "review", lastSeen: "18 sec", salt: "responding", edr: "healthy", ip: "10.24.8.14", minion: "dl-fileserv-01", service: "LanmanServer", packageManager: "Microsoft Intune" },
          { id: "AST-DL-0061", name: "WEB-01", role: "Client portal", platform: "Linux", os: "Ubuntu 24.04 LTS", status: "online", lastSeen: "9 sec", salt: "responding", edr: "healthy", ip: "10.24.8.31", minion: "dl-web-01", service: "nginx", packageManager: "Ubuntu Pro mirror" },
          { id: "AST-DL-0050", name: "PRINTSRV-01", role: "Print server", platform: "Windows", os: "Windows Server 2022", status: "review", lastSeen: "27 sec", salt: "responding", edr: "healthy", ip: "10.24.8.22", minion: "dl-printsrv-01", service: "Spooler", packageManager: "Microsoft Intune" },
        ],
      },
      {
        id: "site-davis-west",
        name: "West office",
        location: "Tacoma, WA",
        relay: "WEST-RELAY-01 · visibility interrupted",
        assets: [
          { id: "AST-DL-0077", name: "WEST-LT-22", role: "Paralegal laptop", platform: "Windows", os: "Windows 11 24H2", status: "offline", lastSeen: "74 sec", salt: "silent", edr: "last known healthy", ip: "10.31.4.72", minion: "dl-west-lt-22", service: "W32Time", packageManager: "Microsoft Intune" },
          { id: "AST-DL-0082", name: "MAC-JD04", role: "Partner workstation", platform: "macOS", os: "macOS 15.6", status: "online", lastSeen: "12 sec", salt: "responding", edr: "healthy", ip: "10.31.4.46", minion: "dl-mac-jd04", service: "com.apple.mDNSResponder", packageManager: "Jamf Pro" },
        ],
      },
    ],
  },
  {
    id: "customer-harborline",
    name: "Harborline Architecture",
    tenantId: "TENANT-HA-0017",
    tier: "Enterprise 100 · Hybrid",
    health: "healthy",
    openCases: 1,
    sites: [
      {
        id: "site-harborline-boston",
        name: "Design studio",
        location: "Boston, MA",
        relay: "BOS-RELAY-02 · online",
        assets: [
          { id: "AST-HA-0140", name: "REVIT-WS-07", role: "Design workstation", platform: "Windows", os: "Windows 11 24H2", status: "online", lastSeen: "7 sec", salt: "responding", edr: "healthy", ip: "10.81.12.47", minion: "ha-revit-ws-07", service: "W32Time", packageManager: "Microsoft Configuration Manager" },
          { id: "AST-HA-0144", name: "NAS-02", role: "Project archive", platform: "Linux", os: "Rocky Linux 9.6", status: "online", lastSeen: "16 sec", salt: "responding", edr: "healthy", ip: "10.81.12.18", minion: "ha-nas-02", service: "smb", packageManager: "Satellite" },
          { id: "AST-HA-0151", name: "CAD-MAC-04", role: "Visualization workstation", platform: "macOS", os: "macOS 15.6", status: "online", lastSeen: "21 sec", salt: "responding", edr: "healthy", ip: "10.81.12.63", minion: "ha-cad-mac-04", service: "com.apple.mDNSResponder", packageManager: "Jamf Pro" },
        ],
      },
    ],
  },
  {
    id: "customer-pine-crown",
    name: "Pine & Crown Dental",
    tenantId: "TENANT-PC-0031",
    tier: "Micro Corp 25 · Cloud + clinic",
    health: "review",
    openCases: 2,
    sites: [
      {
        id: "site-pine-north",
        name: "North clinic",
        location: "Portland, OR",
        relay: "PDX-RELAY-01 · online",
        assets: [
          { id: "AST-PC-0210", name: "DENTAL-SRV-01", role: "Practice database", platform: "Windows", os: "Windows Server 2022", status: "online", lastSeen: "11 sec", salt: "responding", edr: "healthy", ip: "10.55.2.10", minion: "pc-dental-srv-01", service: "MSSQLSERVER", packageManager: "Microsoft Intune" },
          { id: "AST-PC-0217", name: "XRAY-WS-03", role: "Imaging workstation", platform: "Windows", os: "Windows 11 24H2", status: "review", lastSeen: "39 sec", salt: "responding", edr: "review", ip: "10.55.2.37", minion: "pc-xray-ws-03", service: "W32Time", packageManager: "Microsoft Intune" },
        ],
      },
    ],
  },
  {
    id: "customer-alder-creek",
    name: "Alder Creek Manufacturing",
    tenantId: "TENANT-AC-0048",
    tier: "Recursion 500 · On-premise",
    health: "healthy",
    openCases: 0,
    sites: [
      {
        id: "site-alder-plant1",
        name: "Plant 1",
        location: "Grand Rapids, MI",
        relay: "GRR-RELAY-01 · online",
        assets: [
          { id: "AST-AC-0302", name: "ERP-SRV-02", role: "ERP application", platform: "Windows", os: "Windows Server 2025", status: "online", lastSeen: "8 sec", salt: "responding", edr: "healthy", ip: "10.92.6.12", minion: "ac-erp-srv-02", service: "W3SVC", packageManager: "Microsoft Configuration Manager" },
          { id: "AST-AC-0318", name: "ENG-UBUNTU-05", role: "Engineering compute", platform: "Linux", os: "Ubuntu 24.04 LTS", status: "online", lastSeen: "14 sec", salt: "responding", edr: "healthy", ip: "10.92.6.55", minion: "ac-eng-ubuntu-05", service: "sshd", packageManager: "Landscape" },
        ],
      },
    ],
  },
];

const backofficeAssets = backofficeCustomers.flatMap((customer) => customer.sites.flatMap((site) => site.assets.map((asset) => ({ ...asset, customerId: customer.id, customer: customer.name, tenantId: customer.tenantId, siteId: site.id, site: site.name, location: site.location, relay: site.relay }))));

const saltCommandTemplates = [
  { id: "ping", label: "Verify bound Minion", intent: "PRESENCE_VERIFY v1", fun: "test.ping", mode: "read_only", description: "Confirm that the selected, enrolled Minion returns through the existing control path.", returnShape: "responding · latency · binding" },
  { id: "identity", label: "Read OS identity", intent: "ASSET_IDENTITY_VIEW v1", fun: "grains.item", mode: "read_only", description: "Return only the approved operating-system and kernel identity fields.", returnShape: "os · osrelease · kernel" },
  { id: "disk", label: "Read disk usage", intent: "DISK_USAGE_SUMMARY v1", fun: "disk.usage", mode: "read_only", description: "Return normalized volume capacity and utilization without filesystem mutation.", returnShape: "volume · capacity · used %" },
  { id: "service", label: "Check approved service", intent: "SERVICE_HEALTH_VIEW v1", fun: "service.status", mode: "read_only", description: "Read the state of one service already bound to the asset profile.", returnShape: "service · running" },
  { id: "package", label: "View package compliance", intent: "PACKAGE_COMPLIANCE_VIEW v1", fun: "pkg.version", mode: "read_only", description: "Compare observed versions with the customer's package authority. Salt cannot install or update.", returnShape: "package · observed · authority" },
];

const operatorNotes = [
  { text: "Verify the signal before changing the system.", speaker: "Recursion", context: "Evidence before action" },
  { text: "Keep the change small and the evidence clear.", speaker: "Recursion", context: "Scoped change planning" },
  { text: "A quiet agent needs an independent check.", speaker: "Recursion", context: "Check interrupted visibility" },
  { text: "Prepare the rollback before the repair.", speaker: "Recursion", context: "Recovery preparation" },
  { text: "Leave the next operator a clear record.", speaker: "Recursion", context: "Handoff readiness" },
  { text: "Pause, inspect, and verify.", speaker: "Recursion", context: "Guarded operations" },
];

function SignupPage({ onBack }) {
  const [tenantId, setTenantId] = useState("");
  const [government, setGovernment] = useState(false);
  const [governmentCloud, setGovernmentCloud] = useState("gcc");
  const [connection, setConnection] = useState("idle");
  const [plan, setPlan] = useState("enterprise");
  const [enterpriseSeats, setEnterpriseSeats] = useState(50);
  const [automation, setAutomation] = useState("salt");
  const [edr, setEdr] = useState(false);
  const [phoneSupport, setPhoneSupport] = useState(false);
  const [onsiteSupport, setOnsiteSupport] = useState(false);
  const [p1Support, setP1Support] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [deployment, setDeployment] = useState("idle");
  const [deploymentStep, setDeploymentStep] = useState(0);
  const [error, setError] = useState("");
  const tenantInput = useRef(null);
  const authorizationInput = useRef(null);
  const signupTimers = useRef([]);

  useEffect(() => () => signupTimers.current.forEach(clearTimeout), []);
  const later = (callback, ms) => {
    const timer = setTimeout(callback, ms);
    signupTimers.current.push(timer);
  };

  const selectedPlan = signupPlans.find((option) => option.id === plan);
  const hasInfrastructurePacks = plan === "enterprise" || plan === "recursion";
  const seatLabel = plan === "enterprise" ? `${enterpriseSeats} seats` : selectedPlan.seats;
  const humanSupportLabel = [
    phoneSupport && "Phone",
    onsiteSupport && "Onsite",
    p1Support && "P1 On-Call",
  ].filter(Boolean).join(" + ") || "None";
  const tenantValid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tenantId.trim());

  const updateTenant = (value) => {
    setTenantId(value);
    setConnection("idle");
    setDeployment("idle");
    setError("");
  };

  const connectTenant = () => {
    if (!tenantValid) {
      setError("Enter a valid Microsoft tenant ID in GUID format.");
      tenantInput.current?.focus();
      return;
    }
    signupTimers.current.forEach(clearTimeout);
    signupTimers.current = [];
    setError("");
    setConnection("checking");
    later(() => setConnection("connected"), 1100);
  };

  const startDeployment = (event) => {
    event.preventDefault();
    if (connection !== "connected") {
      setError("Connect and verify the Microsoft tenant before deployment.");
      tenantInput.current?.focus();
      return;
    }
    if (!authorized) {
      setError("Confirm the authorization statement to continue.");
      authorizationInput.current?.focus();
      return;
    }
    signupTimers.current.forEach(clearTimeout);
    signupTimers.current = [];
    setError("");
    setDeployment("deploying");
    setDeploymentStep(0);
    later(() => setDeploymentStep(1), 600);
    later(() => setDeploymentStep(2), 1200);
    later(() => setDeploymentStep(3), 1800);
    later(() => setDeploymentStep(4), 2400);
    later(() => setDeployment("complete"), 2800);
  };

  const resetSignup = () => {
    setDeployment("idle");
    setDeploymentStep(0);
    setAuthorized(false);
  };

  return (
    <section className="signup-page">
      <form className="signup-main" onSubmit={startDeployment} noValidate>
        <button className="back-link signup-back" type="button" onClick={onBack}><ArrowRight size={18} /> Back to simulation</button>
        <header className="signup-header">
          <div>
            <p className="eyebrow">Zero-touch signup · prototype</p>
            <h1>Deploy Recursion</h1>
            <p>One secure Microsoft process. No unsolicited sales calls.</p>
          </div>
          <span className="self-serve-status"><span className="status-dot" /> Self-serve</span>
        </header>

        <div className="signup-assurance" aria-label="Signup assurances">
          <span><LockKey size={17} /> Microsoft authorization</span>
          <span><CreditCard size={17} /> Subscription billing via Microsoft</span>
          <span><CloudCheck size={17} /> Autonomous deployment</span>
        </div>

        {deployment === "complete" ? (
          <section className="deployment-complete" aria-live="polite">
            <span className="completion-symbol"><CheckCircle size={34} weight="light" /></span>
            <p className="eyebrow">Deployment prepared</p>
            <h2>Your Recursion workspace is ready</h2>
            <p>The prototype completed the authorization path for <strong>{selectedPlan.name}</strong>. A live deployment would now apply the approved tenant policy and begin consent-based onboarding.</p>
            <div className="completed-details">
              <span><strong>{seatLabel}</strong><small>Coverage</small></span>
              <span><strong>{government ? governmentCloud.toUpperCase() : "Commercial"}</strong><small>Microsoft cloud</small></span>
              <span><strong>{edr ? "CrowdStrike queued" : "Not selected"}</strong><small>EDR track</small></span>
              <span><strong>{humanSupportLabel}</strong><small>Human support availability</small></span>
            </div>
            <button className="primary-action completion-action" type="button" onClick={resetSignup}>Review another configuration</button>
            <p className="prototype-note"><LockKey size={14} /> Prototype only: no tenant, billing, support, or deployment request was sent.</p>
          </section>
        ) : (
          <>
            <fieldset className="signup-section tenant-section">
              <legend><span>01</span> Microsoft tenant</legend>
              <div className="tenant-grid">
                <label className="field-label" htmlFor="tenant-id">Tenant ID</label>
                <div className={`tenant-input ${error && !tenantValid ? "has-error" : ""}`}>
                  <WindowsLogo size={23} weight="light" />
                  <input ref={tenantInput} id="tenant-id" value={tenantId} onChange={(event) => updateTenant(event.target.value)} placeholder="00000000-0000-0000-0000-000000000000" autoComplete="off" aria-describedby="tenant-help signup-error" aria-invalid={Boolean(error && !tenantValid)} />
                  <button type="button" onClick={connectTenant} disabled={connection === "checking"}>
                    {connection === "checking" ? <><CircleNotch className="spin" size={18} /> Verifying</> : connection === "connected" ? <><CheckCircle size={18} weight="fill" /> Verified</> : "Connect Microsoft"}
                  </button>
                </div>
                <p id="tenant-help" className="field-help">Tenant ID identifies the directory; Microsoft sign-in separately confirms administrator consent and an account billing method. Recursion never sees your password or card details.</p>
              </div>

              <label className="flag-row">
                <span className="flag-icon"><GlobeHemisphereWest size={24} weight="light" /></span>
                <span><strong>Government cloud</strong><small>Use a separate sovereign Microsoft authorization boundary.</small></span>
                <input type="checkbox" checked={government} onChange={(event) => { setGovernment(event.target.checked); setConnection("idle"); }} />
              </label>
              {government && <div className="gov-options" role="radiogroup" aria-label="Government cloud">
                {["gcc", "gcc high", "dod"].map((cloud) => <label key={cloud} className={governmentCloud === cloud ? "selected" : ""}><input type="radio" name="government-cloud" value={cloud} checked={governmentCloud === cloud} onChange={() => { setGovernmentCloud(cloud); setConnection("idle"); }} /><span>{cloud === "dod" ? "DoD" : cloud.replace("gcc", "GCC").replace(" high", " High")}</span></label>)}
              </div>}

              <div className={`billing-line ${connection === "connected" ? "is-verified" : ""}`}>
                <CreditCard size={20} weight="light" />
                <span><strong>Microsoft account billing method</strong><small>{connection === "connected" ? "Confirmed for this prototype flow" : "Microsoft confirms it—or opens billing setup—during connection"}</small></span>
                <span>{connection === "connected" ? <><Check size={16} /> Ready</> : "Pending"}</span>
              </div>
            </fieldset>

            <fieldset className="signup-section plan-section">
              <legend><span>02</span> Choose coverage</legend>
              <div className="plan-grid">
                {signupPlans.map((option) => <label key={option.id} className={`plan-option ${plan === option.id ? "selected" : ""}`}>
                  <input type="radio" name="plan" value={option.id} checked={plan === option.id} onChange={() => { setPlan(option.id); setDeployment("idle"); }} />
                  <span className="plan-radio" />
                  <strong>{option.name}</strong>
                  <span className="plan-seats">{option.seats}</span>
                  <small>{option.detail}</small>
                </label>)}
              </div>
              {plan === "enterprise" && <div className="seat-choice" role="radiogroup" aria-label="Enterprise seat count"><span>Enterprise capacity</span>{[50, 100].map((count) => <label key={count} className={enterpriseSeats === count ? "selected" : ""}><input type="radio" name="enterprise-seats" checked={enterpriseSeats === count} onChange={() => setEnterpriseSeats(count)} /><span>{count} seats</span></label>)}</div>}
              <p className="plan-disclaimer">Plan names describe Recursion coverage and are not Microsoft product editions. Final pricing appears before a live authorization.</p>
            </fieldset>

            <fieldset className="signup-section capability-section">
              <legend><span>03</span> Deployment packs</legend>
              {hasInfrastructurePacks ? <>
                <div className="included-packs">
                  <div><span className="pack-icon"><HardDrives size={24} weight="light" /></span><span><strong>Hyper-V</strong><small>Host and guest operational coverage</small></span><CheckCircle size={20} /></div>
                  <div><span className="pack-icon"><CloudCheck size={24} weight="light" /></span><span><strong>Disaster Recovery</strong><small>Configured and verifiable protection</small></span><CheckCircle size={20} /></div>
                </div>
                <div className="automation-choice">
                  <div><span className="pack-icon"><FlowArrow size={24} weight="light" /></span><span><strong>Automation engine</strong><small>Choose the approved execution path.</small></span></div>
                  <div role="radiogroup" aria-label="Automation engine">{["ansible", "salt"].map((engine) => <label key={engine} className={automation === engine ? "selected" : ""}><input type="radio" name="automation" checked={automation === engine} onChange={() => setAutomation(engine)} /><span>{engine === "salt" ? "Salt" : "Ansible"}</span></label>)}</div>
                </div>
              </> : <div className="capability-locked"><ShieldChevron size={24} weight="light" /><span><strong>Microsoft 365 coverage selected</strong><small>Hyper-V, DR, and infrastructure automation are included with Enterprise and Recursion plans.</small></span></div>}

              <label className={`edr-track ${edr ? "selected" : ""}`}>
                <span className="pack-icon"><ShieldChevron size={25} weight="light" /></span>
                <span><strong>CrowdStrike zero-touch EDR</strong><small>Separate autonomous deployment track · available with every plan · existing CrowdStrike licensing required</small></span>
                <input type="checkbox" checked={edr} onChange={(event) => setEdr(event.target.checked)} />
              </label>
            </fieldset>

            <fieldset className="signup-section human-support-section">
              <legend><span>04</span> Human support options</legend>
              <p className="support-intro">Keep the autonomous plan and add a person only when you request one. Selecting availability does not place a call, schedule a visit, or authorize marketing contact.</p>
              <div className="support-option-grid">
                <label className={`support-option ${phoneSupport ? "selected" : ""}`}>
                  <span className="support-icon"><PhoneCall size={25} weight="light" /></span>
                  <span className="support-copy"><strong>Human phone support</strong><small>Customer-requested or explicitly scheduled calls only. The exact rate and what counts as a billable call appear before connection.</small><span className="support-rate">Billed per completed support call</span></span>
                  <input type="checkbox" checked={phoneSupport} onChange={(event) => setPhoneSupport(event.target.checked)} aria-label="Add human phone support availability" />
                </label>
                <label className={`support-option ${onsiteSupport ? "selected" : ""}`}>
                  <span className="support-icon"><MapPin size={25} weight="light" /></span>
                  <span className="support-copy"><strong>In-person support</strong><small>Onsite technical labor is billed hourly. Service-area eligibility and a travel estimate are required before scheduling.</small><span className="support-rate">Billed per technician hour</span></span>
                  <input type="checkbox" checked={onsiteSupport} onChange={(event) => setOnsiteSupport(event.target.checked)} aria-label="Add in-person support availability" />
                </label>
                <label className={`support-option p1-support-option ${p1Support ? "selected" : ""}`}>
                  <span className="support-icon"><ShieldCheck size={25} weight="light" /></span>
                  <span className="support-copy"><strong>P1 On-Call Support</strong><small>Critical incidents with Live Remote Operations. A P1 operator receives the evidence, recovery clocks, and approved scope.</small><span className="support-rate">Entitlement priced before activation</span></span>
                  <input type="checkbox" checked={p1Support} onChange={(event) => setP1Support(event.target.checked)} aria-label="Add P1 On-Call Support availability" />
                </label>
              </div>
              {onsiteSupport && <div className="travel-terms" role="note">
                <MapPin size={22} weight="light" />
                <span><strong>Travel approval comes before dispatch</strong><small>Distance and service area determine availability. Travel time, mileage, tolls, parking, lodging, airfare, minimum hours, and after-hours rates may apply. You receive the exact terms, estimate, and approval cap before anyone is sent.</small></span>
                <span className="travel-status">Eligibility pending</span>
              </div>}
              {p1Support && <div className="p1-terms" role="note">
                <ShieldChevron size={22} weight="light" />
                <span><strong>Live operations remain customer-authorized</strong><small>Requesting P1 does not grant remote access or start billing. Response target, availability, scope, and exact commercial terms appear before activation.</small></span>
                <span className="planned-label">Failover Ops · planned</span>
              </div>}
              <p className="support-consent"><CheckCircle size={16} /> Support professionals contact you only after you request or schedule service. This selection is not marketing consent.</p>
            </fieldset>

            <label className="authorization-check">
              <input ref={authorizationInput} type="checkbox" checked={authorized} onChange={(event) => setAuthorized(event.target.checked)} />
              <span><strong>Authorize secure readiness checks</strong><small>Recursion will request only the permissions required for the selected services. Privileged deployment begins only after Microsoft consent.</small></span>
            </label>
            {error && <p id="signup-error" className="signup-error" role="alert">{error}</p>}
          </>
        )}
      </form>

      <aside className="signup-summary" aria-label="Deployment summary">
        <header><p className="eyebrow">Your configuration</p><h2>{selectedPlan.name}</h2><p>{seatLabel}</p></header>
        <dl>
          <div><dt>Microsoft cloud</dt><dd>{government ? governmentCloud.replace("gcc", "GCC").replace(" high", " High").replace("dod", "DoD") : "Commercial"}</dd></div>
          <div><dt>Tenant</dt><dd>{tenantValid ? `${tenantId.slice(0, 8)}••••` : "Not connected"}</dd></div>
          <div><dt>Billing</dt><dd className={connection === "connected" ? "verified-copy" : ""}>{connection === "connected" ? "Microsoft verified" : "Pending"}</dd></div>
          <div><dt>Infrastructure</dt><dd>{hasInfrastructurePacks ? `Hyper-V · DR · ${automation === "salt" ? "Salt" : "Ansible"}` : "Microsoft 365"}</dd></div>
          <div><dt>EDR deployment</dt><dd>{edr ? "CrowdStrike" : "Not selected"}</dd></div>
          <div><dt>Human support</dt><dd>{humanSupportLabel}</dd></div>
        </dl>

        {deployment === "deploying" ? <div className="deployment-progress" aria-live="polite">
          <h3><CircleNotch className="spin" size={20} /> Preparing deployment</h3>
          {deploymentLabels.map((label, index) => <p key={label} className={deploymentStep > index ? "done" : deploymentStep === index ? "active" : ""}><span>{index + 1}</span>{label}{deploymentStep > index && <Check size={16} />}</p>)}
        </div> : <>
          <button className="primary-action summary-action" type="submit" onClick={startDeployment} disabled={connection !== "connected" || !authorized}><RocketLaunch size={20} /> Authorize &amp; start deployment</button>
          <p className="summary-note"><LockKey size={15} /> No unsolicited sales call. Microsoft handles subscription billing; billable human support is approved separately before use.</p>
        </>}

        <footer><span><CheckSquare size={17} /> One process</span><span><Buildings size={17} /> Built for your tenant</span></footer>
      </aside>
    </section>
  );
}

function AdminDialog({ stage, onClose, onAdvance }) {
  const titles = { barrier: "Administrator authorization required", requesting: "Secure approval requested", approved: "Administrator verified" };

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="admin-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close authorization dialog"><X size={20} /></button>
        <span className={`dialog-symbol ${stage === "approved" ? "approved" : ""}`}>{stage === "approved" ? <ShieldCheck size={30} weight="light" /> : <LockKey size={30} weight="light" />}</span>
        <p className="eyebrow">Secure takeover workflow · simulation</p>
        <h2 id="admin-title">{titles[stage]}</h2>

        {stage === "barrier" && <>
          <p>In a live environment, this fix requires approved administrator access. This simulation lets you preview the protected authorization handoff.</p>
          <div className="security-note"><LockKey size={18} /> No request is sent, and Recursion will never ask you to paste a password into chat.</div>
          <div className="dialog-actions"><button className="primary-action compact" onClick={() => onAdvance("requesting")}><Key size={19} /> Preview secure access</button><button className="quiet-button" onClick={onClose}>Cancel</button></div>
        </>}

        {stage === "requesting" && <>
          <p>A live deployment would now send an approval request through the protected admin channel. No credentials are exposed to this conversation.</p>
          <div className="approval-card"><span className="pulse-dot" /><div><strong>Simulated administrator approval</strong><span>Davis Law · Microsoft 365</span></div></div>
          <div className="dialog-actions"><button className="primary-action compact" onClick={() => onAdvance("approved")}><Check size={19} /> Approve simulation</button><button className="quiet-button" onClick={onClose}>Cancel</button></div>
        </>}

        {stage === "approved" && <>
          <p>Approved access is active for this fix only. The action is time-limited, reversible, and logged.</p>
          <div className="approval-card success-card"><CheckCircle size={22} weight="fill" /><div><strong>Scoped access confirmed</strong><span>Expires in 10 minutes · audit trail on</span></div></div>
          <button className="primary-action full" onClick={() => onAdvance("resume")}><Wrench size={19} /> Resume takeover workflow <ArrowRight size={18} /></button>
        </>}
      </section>
    </div>
  );
}

function TrialDialog({ stage, email, company, onEmailChange, onCompanyChange, onClose, onSubmit }) {
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="dialog trial-dialog" role="dialog" aria-modal="true" aria-labelledby="trial-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close free trial dialog"><X size={20} /></button>
        <span className={`dialog-symbol ${stage === "ready" ? "approved" : ""}`}>{stage === "ready" ? <CheckCircle size={30} weight="light" /> : <RocketLaunch size={30} weight="light" />}</span>
        <p className="eyebrow">From simulation to live</p>
        {stage === "form" ? <>
          <h2 id="trial-title">Try Recursion in your environment</h2>
          <p>Bring the same verified workflow to a small live pilot. You stay in control of every privileged action.</p>
          <div className="trial-terms" aria-label="Trial terms"><span><Check size={16} /> 14 days</span><span><Check size={16} /> 5 devices</span><span><Check size={16} /> No credit card</span></div>
          <form className="trial-form" onSubmit={onSubmit}>
            <label>Work email<input type="email" value={email} onChange={(event) => onEmailChange(event.target.value)} placeholder="you@example.com" required /></label>
            <label>Company<input value={company} onChange={(event) => onCompanyChange(event.target.value)} placeholder="Your company" required /></label>
            <button className="primary-action full" type="submit"><RocketLaunch size={19} /> Start my free trial <ArrowRight size={18} /></button>
          </form>
          <p className="prototype-note"><LockKey size={14} /> Prototype only: this form sends and stores nothing.</p>
        </> : <>
          <h2 id="trial-title">Your trial request is ready</h2>
          <p>The conversion flow works. In production, this handoff creates a tenant sandbox and begins consent-based device onboarding.</p>
          <div className="approval-card success-card"><CheckCircle size={22} weight="fill" /><div><strong>{company}</strong><span>{email} · 14-day pilot · 5 devices</span></div></div>
          <button className="primary-action full" onClick={onClose}>Return to the simulation</button>
        </>}
      </section>
    </div>
  );
}

function CustomerMonitor() {
  const [report, setReport] = useState("");
  const [intervention, setIntervention] = useState("idle");
  const [interventionStep, setInterventionStep] = useState(0);
  const monitorTimers = useRef([]);
  const reportInput = useRef(null);

  useEffect(() => () => monitorTimers.current.forEach(clearTimeout), []);

  const beginIntervention = (event) => {
    event.preventDefault();
    if (!report.trim()) {
      reportInput.current?.focus();
      return;
    }
    monitorTimers.current.forEach(clearTimeout);
    monitorTimers.current = [];
    setIntervention("running");
    setInterventionStep(0);
    [700, 1400].forEach((delay, index) => {
      monitorTimers.current.push(setTimeout(() => setInterventionStep(index + 1), delay));
    });
    monitorTimers.current.push(setTimeout(() => setIntervention("guarded"), 2600));
  };

  const resetIntervention = () => {
    monitorTimers.current.forEach(clearTimeout);
    monitorTimers.current = [];
    setIntervention("idle");
    setInterventionStep(0);
    setReport("");
  };

  const interventionSteps = [
    "Confirm the affected site and service",
    "Compare endpoint, ISP, and service signals",
    "Test the approved recovery path",
    "Verify access from the user side",
  ];

  return (
    <section className="proactive-page customer-monitor">
      <header className="proactive-header">
        <div>
          <p className="eyebrow">Davis Law · Environment monitor</p>
          <h1>Pro Bit v1<span className="trademark">™</span></h1>
          <p>Continuous checks, verified recoveries, and a clear record of what Recursion handled before it became a ticket.</p>
        </div>
        <div className="proactive-header-status">
          <span className="prototype-badge">Prototype · simulated tenant data</span>
          <span className="protected-status"><span className="status-dot" /> Protected</span>
        </div>
      </header>

      <section className="daily-summary" aria-label="Today's proactive maintenance summary">
        <article className="metric-card featured"><span className="metric-icon"><ShieldCheck size={25} weight="light" /></span><strong>1</strong><p>Estimated tickets avoided</p><small>Repaired and verified before a user report</small></article>
        <article className="metric-card"><span className="metric-icon"><Wrench size={25} weight="light" /></span><strong>3</strong><p>Autonomous remediations</p><small>All changes verified · 0 rolled back</small></article>
        <article className="metric-card"><span className="metric-icon"><ArrowsClockwise size={25} weight="light" /></span><strong>14,382</strong><p>Checks completed today</p><small>Endpoints, services, logins, web, and ISP</small></article>
        <article className="metric-card"><span className="metric-icon"><CheckCircle size={25} weight="light" /></span><strong>99.98%</strong><p>Environment availability</p><small>1 identity review needs attention</small></article>
      </section>

      <div className="monitor-layout">
        <section className="activity-panel">
          <header className="panel-heading"><div><h2>Today’s protection activity</h2><p>Every detection, decision, action, and verification is recorded.</p></div><span className="live-status"><span className="status-dot" /> Live</span></header>
          <div className="activity-list">
            {proactiveActivity.map((item) => <article className="activity-item" key={`${item.time}-${item.title}`}>
              <time>{item.time}</time>
              <span className={`activity-mark ${item.avoided ? "avoided" : "observed"}`}>{item.avoided ? <CheckCircle size={20} weight="fill" /> : <ShieldChevron size={20} />}</span>
              <div className="activity-copy">
                <div><strong>{item.title}</strong>{item.avoided && <span className="avoided-label">Ticket avoided</span>}</div>
                <span>{item.asset}</span>
                <p>{item.detail}</p>
                <small>Verified record · {item.workflow}</small>
              </div>
            </article>)}
          </div>
          <p className="metric-definition"><CheckSquare size={15} /> “Tickets avoided” is an estimate: one unique issue detected, safely repaired, and independently verified before anyone reported it.</p>
        </section>

        <aside className={`intervention-panel ${intervention !== "idle" ? "is-active" : ""}`}>
          <header>
            <span className="intervention-symbol"><Sparkle size={28} weight="light" /></span>
            <p className="eyebrow">Need help right now?</p>
            <h2>Start an immediate Recursion intervention</h2>
            <p>This starts the autonomous workflow first. It is not a live-support request and it does not place a call.</p>
          </header>

          {intervention === "idle" ? <form className="report-form" onSubmit={beginIntervention}>
            <label htmlFor="monitor-report">What is not working?</label>
            <textarea ref={reportInput} id="monitor-report" value={report} onChange={(event) => setReport(event.target.value)} placeholder="Example: The internet is dropping at the main office" rows={4} />
            <button className="primary-action full" type="submit"><PaperPlaneTilt size={20} /> Report problem</button>
          </form> : <section className="intervention-run" aria-live="polite">
            <div className="case-line"><span>Case PB-1048</span><strong>{intervention === "running" ? "Intervening now" : intervention === "guarded" ? "Guarded stop" : "Live support requested"}</strong></div>
            <p className="reported-issue">“{report}”</p>
            <div className="intervention-steps">
              {interventionSteps.map((step, index) => {
                const isDone = interventionStep > index && (intervention === "running" || index < 2);
                const isActive = intervention === "running" ? interventionStep === index : index === 2;
                return <p key={step} className={isActive ? "active" : isDone ? "done" : ""}>
                  <span>{index + 1}</span>{step}{isDone && <Check size={15} />}
                </p>;
              })}
            </div>
            {intervention === "guarded" && <div className="guarded-message"><LockKey size={19} /><span><strong>No unsafe change was made</strong><small>The primary ISP appears unavailable and no verified backup route is ready. Recursion stopped with the evidence preserved.</small></span></div>}
            {intervention === "escalated" && <div className="guarded-message escalated"><PhoneCall size={19} /><span><strong>Live-support request routed</strong><small>Case PB-1048 and its evidence are ready. Availability and the exact billable rate are shown for approval before a technician connects. No charge has been made.</small></span></div>}
            {intervention !== "running" && <button className="quiet-button reset-report" type="button" onClick={resetIntervention}>Report another problem</button>}
          </section>}

          <div className="live-support-action">
            <button className="secondary-action" type="button" disabled={intervention !== "guarded"} onClick={() => setIntervention("escalated")}><PhoneCall size={20} /> Request immediate live support</button>
            <small>{intervention === "guarded" ? "Available because the autonomous workflow reached a guarded stop." : intervention === "escalated" ? "Request routed with evidence attached." : "Available if the autonomous workflow cannot safely finish."}</small>
          </div>
        </aside>
      </div>
    </section>
  );
}

function OverrideDialog({ reason, duration, error, onReasonChange, onDurationChange, onClose, onApply }) {
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="dialog override-dialog" role="dialog" aria-modal="true" aria-labelledby="override-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close manual override"><X size={20} /></button>
        <span className="dialog-symbol"><LockKey size={30} weight="light" /></span>
        <p className="eyebrow">Pro Bit policy control · separate from technician jobs</p>
        <h2 id="override-title">Place a change-eligibility hold</h2>
        <p>This prevents new automated low-risk changes for Davis Law. Monitoring, scheduled read-only checks, and evidence collection continue; technician jobs still require their own explicit dispatch.</p>
        <label className="override-field">Reason for policy hold<textarea value={reason} onChange={(event) => onReasonChange(event.target.value)} rows={3} placeholder="Required for the audit trail" /></label>
        <fieldset className="duration-choice"><legend>Automatic expiry</legend>{[15, 30, 60].map((minutes) => <label key={minutes} className={duration === minutes ? "selected" : ""}><input type="radio" name="override-duration" checked={duration === minutes} onChange={() => onDurationChange(minutes)} /><span>{minutes} min</span></label>)}</fieldset>
        {error && <p className="override-error" role="alert">{error}</p>}
        <div className="dialog-actions"><button className="primary-action compact" onClick={onApply}><LockKey size={18} /> Apply audited hold</button><button className="quiet-button" onClick={onClose}>Cancel</button></div>
      </section>
    </div>
  );
}

function BackendPanel({ onExit, initialDeskView = "customers" }) {
  const [deskView, setDeskView] = useState(["customers", "rmm", "salt", "queue", "timeline", "signals"].includes(initialDeskView) ? initialDeskView : "customers");
  const [selectedCaseId, setSelectedCaseId] = useState("INC-4821");
  const [selectedTimelineStep, setSelectedTimelineStep] = useState(0);
  const [targetLocked, setTargetLocked] = useState(true);
  const [activeIntent, setActiveIntent] = useState(null);
  const [intentState, setIntentState] = useState("idle");
  const [scanState, setScanState] = useState("idle");
  const [paused, setPaused] = useState(false);
  const [overrideOpen, setOverrideOpen] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [overrideDuration, setOverrideDuration] = useState(30);
  const [overrideError, setOverrideError] = useState("");
  const [jobNotice, setJobNotice] = useState("");
  const [policyNotice, setPolicyNotice] = useState("");
  const [caseRuntimeRecords, setCaseRuntimeRecords] = useState({});
  const [runtimeJobLedger, setRuntimeJobLedger] = useState([]);
  const [submittedRequests, setSubmittedRequests] = useState({});
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [selectedCustomerId, setSelectedCustomerId] = useState("customer-davis");
  const [selectedFleetAssetId, setSelectedFleetAssetId] = useState("AST-DL-0042");
  const [expandedTree, setExpandedTree] = useState({ "customer-davis": true, "site-davis-main": true, "site-davis-west": true });
  const [rmmQuery, setRmmQuery] = useState("");
  const [rmmPlatform, setRmmPlatform] = useState("all");
  const [rmmStatus, setRmmStatus] = useState("all");
  const [rmmState, setRmmState] = useState("idle");
  const [rmmNotice, setRmmNotice] = useState("");
  const [rmmSessionState, setRmmSessionState] = useState("idle");
  const [selectedSaltIntentId, setSelectedSaltIntentId] = useState("ping");
  const [saltState, setSaltState] = useState("idle");
  const [saltSnapshotId, setSaltSnapshotId] = useState("TS-8821");
  const [saltEvents, setSaltEvents] = useState([
    { time: "11:18:04", event: "return_filtered", detail: "JOB-7798 · 5 approved fields retained", tone: "healthy" },
    { time: "11:18:04", event: "interpretation", detail: "Evidence only · mutation none", tone: "healthy" },
  ]);
  const [saltLedger, setSaltLedger] = useState([
    { time: "11:18", id: "JOB-7798", intent: "ASSET_IDENTITY_VIEW v1", target: "TS-8814 · 1", phase: "Returned", outcome: "Filtered evidence" },
    { time: "11:12", id: "JOB-7792", intent: "PRESENCE_VERIFY v1", target: "TS-8806 · 1", phase: "Returned", outcome: "Responding" },
  ]);
  const backendTimers = useRef({ scan: null, intent: null, rmm: null, salt: null });
  const runtimeSequence = useRef(0);

  useEffect(() => () => Object.values(backendTimers.current).forEach((timer) => clearTimeout(timer)), []);

  const selectedCase = technicianCases.find((item) => item.id === selectedCaseId) || technicianCases[0];
  const selectedCustomer = backofficeCustomers.find((customer) => customer.id === selectedCustomerId) || backofficeCustomers[0];
  const customerAssets = backofficeAssets.filter((asset) => asset.customerId === selectedCustomer.id);
  const selectedFleetAsset = customerAssets.find((asset) => asset.id === selectedFleetAssetId) || customerAssets[0];
  const selectedFleetSite = selectedCustomer.sites.find((site) => site.id === selectedFleetAsset?.siteId) || selectedCustomer.sites[0];
  const selectedSaltIntent = saltCommandTemplates.find((intent) => intent.id === selectedSaltIntentId) || saltCommandTemplates[0];
  const filteredRmmAssets = customerAssets.filter((asset) => {
    const query = rmmQuery.trim().toLowerCase();
    const queryMatch = !query || [asset.name, asset.id, asset.site, asset.role, asset.os].some((value) => value.toLowerCase().includes(query));
    return queryMatch && (rmmPlatform === "all" || asset.platform === rmmPlatform) && (rmmStatus === "all" || asset.status === rmmStatus);
  });
  const onlineAssetCount = customerAssets.filter((asset) => asset.status === "online").length;
  const reviewAssetCount = customerAssets.filter((asset) => asset.status === "review").length;
  const interruptedAssetCount = customerAssets.filter((asset) => asset.status === "offline").length;
  const caseProfiles = {
    "INC-4821": { requester: "Jordan Davis", email: "jordan@davislaw.example.com", initials: "JD", location: "Seattle, WA", impact: "Workload impacted", confidence: 88, progress: "4 of 5", checks: [["Identity & ownership", 96, "Verified"], ["Guest & device", 91, "Verified"], ["Network path", 84, "Stable"], ["Application health", 79, "Review"]] },
    "INC-4822": { requester: "Jordan Davis", email: "jordan@davislaw.example.com", initials: "JD", location: "Tacoma, WA", impact: "Visibility interrupted", confidence: 61, progress: "2 of 4", checks: [["Asset identity", 94, "Verified"], ["Endpoint presence", 42, "Inconclusive"], ["Site relay", 39, "Inconclusive"], ["Package posture", 88, "Observed"]] },
    "INC-4818": { requester: "Jordan Davis", email: "jordan@davislaw.example.com", initials: "JD", location: "Remote team", impact: "Administrator review", confidence: 82, progress: "3 of 4", checks: [["Identity context", 89, "Verified"], ["Device binding", 86, "Verified"], ["Location signal", 64, "Review"], ["Access posture", 78, "Unchanged"]] },
    "INC-4824": { requester: "Maria Lee", email: "maria@davislaw.example.com", initials: "ML", location: "Seattle, WA", impact: "Shared print path", confidence: 72, progress: "3 of 5", checks: [["Fleet identity", 93, "Verified"], ["Print server", 78, "Observed"], ["Endpoint path", 67, "Mixed"], ["Vendor telemetry", 22, "Not connected"]] },
    "REC-3041": { requester: "Karen Holt", email: "karen@davislaw.example.com", initials: "KH", location: "Seattle, WA", impact: "One document", confidence: 94, progress: "4 of 5", checks: [["Owner & source", 98, "Verified"], ["Recovery points", 94, "Verified"], ["Safe-copy scan", 96, "Verified"], ["Owner confirmation", 58, "Pending"]] },
  };
  const profile = caseProfiles[selectedCase.id] || caseProfiles["INC-4821"];
  const matchingSignals = technicianSignals.filter((item) => item.assetId === selectedCase.assetId);
  const runtimeRecords = caseRuntimeRecords[selectedCase.id] || [];
  const returnedIntents = new Set(runtimeRecords.map((record) => record.intent).filter(Boolean));
  const baseTimeline = (technicianTimelines[selectedCase.id] || []).filter((step) => !step.pendingIntent || !returnedIntents.has(step.pendingIntent));
  const caseTimeline = [...baseTimeline.filter((step) => step.state !== "pending"), ...runtimeRecords, ...baseTimeline.filter((step) => step.state === "pending")];
  const timelineStep = caseTimeline[Math.min(selectedTimelineStep, Math.max(caseTimeline.length - 1, 0))];
  const timelineAction = timelineStep?.actionId ? selectedCase.actions.find((action) => action.id === timelineStep.actionId) : null;
  const primaryAction = selectedCase.actions.find((action) => action.approval) || selectedCase.actions[0];
  const primarySubmitted = Boolean(submittedRequests[`${selectedCase.id}:${primaryAction.id}`]);
  const operatorQuote = operatorNotes[quoteIndex];
  const deskViews = [
    { id: "customers", label: "Customer Tree", detail: "Tenants & sites", icon: Buildings },
    { id: "rmm", label: "RMM View", detail: "Endpoint fleet", icon: HardDrives },
    { id: "salt", label: "SaltCLI View", detail: "Governed intents", icon: Key },
    { id: "queue", label: "Queue & Case", detail: "Case dossier", icon: ChatsCircle },
    { id: "timeline", label: "Incident Timeline", detail: "Live evidence", icon: ClockCounterClockwise },
    { id: "signals", label: "Signal Triage", detail: "Case matrix", icon: FlowArrow },
  ];
  const caseDesk = ["queue", "timeline", "signals"].includes(deskView);
  const deskHeadings = {
    customers: ["Customer Tree", "Fictitious tenant ownership and infrastructure hierarchy"],
    rmm: ["RMM View", "Cross-platform endpoint presence and inventory"],
    salt: ["SaltCLI View", "Catalog-driven Salt operations · no raw command entry"],
    queue: [`Case ${selectedCase.id}`, "Queue & case dossier"],
    timeline: [`Incident ${selectedCase.id}`, "Append-only live evidence"],
    signals: ["Support Desk", "Signal triage matrix"],
  };
  const [deskHeading, deskSubtitle] = deskHeadings[deskView];

  const appendCaseRecord = (caseId, record) => {
    runtimeSequence.current += 1;
    setCaseRuntimeRecords((current) => ({
      ...current,
      [caseId]: [...(current[caseId] || []), { ...record, runtimeId: `${caseId}-${runtimeSequence.current}` }],
    }));
  };

  const prependJobRecord = (record) => {
    runtimeSequence.current += 1;
    setRuntimeJobLedger((current) => [{ ...record, runtimeId: `job-${runtimeSequence.current}` }, ...current].slice(0, 3));
  };

  const clearFleetOperation = (message = "") => {
    clearTimeout(backendTimers.current.rmm);
    clearTimeout(backendTimers.current.salt);
    setRmmState("idle");
    setRmmSessionState("idle");
    setSaltState("idle");
    if (message) setRmmNotice(message);
  };

  const toggleTreeNode = (nodeId) => {
    setExpandedTree((current) => ({ ...current, [nodeId]: !current[nodeId] }));
  };

  const selectCustomer = (customer) => {
    const nextAsset = customer.sites[0]?.assets[0];
    setSelectedCustomerId(customer.id);
    setSelectedFleetAssetId(nextAsset?.id || "");
    setExpandedTree((current) => ({ ...current, [customer.id]: true, [customer.sites[0]?.id]: true }));
    setRmmQuery("");
    setRmmPlatform("all");
    setRmmStatus("all");
    clearFleetOperation(`Customer scope changed to ${customer.name}. Any unresolved fleet operation was cleared.`);
  };

  const selectFleetSite = (customer, site) => {
    setSelectedCustomerId(customer.id);
    setSelectedFleetAssetId(site.assets[0]?.id || "");
    setExpandedTree((current) => ({ ...current, [customer.id]: true, [site.id]: true }));
    clearFleetOperation(`Site scope changed to ${site.name}. Select one enrolled asset before dispatch.`);
  };

  const selectFleetAsset = (asset) => {
    setSelectedCustomerId(asset.customerId);
    setSelectedFleetAssetId(asset.id);
    clearFleetOperation(`Target locked to ${asset.id}. Any earlier prepared operation was cleared.`);
  };

  const runRmmRefresh = () => {
    if (rmmState === "running") return;
    clearTimeout(backendTimers.current.rmm);
    setRmmState("running");
    setRmmNotice(`RMM_FLEET_INVENTORY_REFRESH v1 is resolving ${selectedCustomer.tenantId} through enrolled read-only paths.`);
    backendTimers.current.rmm = setTimeout(() => {
      setRmmState("returned");
      setRmmNotice(`${customerAssets.length} normalized asset records returned for ${selectedCustomer.name}. No device action was dispatched.`);
    }, 900);
  };

  const runRmmEvidence = (intent) => {
    if (!selectedFleetAsset || rmmState === "running") return;
    clearTimeout(backendTimers.current.rmm);
    setRmmState("running");
    setRmmNotice(`${intent} is bound to ${selectedFleetAsset.id}; the broker is collecting filtered evidence.`);
    backendTimers.current.rmm = setTimeout(() => {
      setRmmState("returned");
      setRmmNotice(`${intent} returned read-only evidence for ${selectedFleetAsset.id}. Missing visibility remains inconclusive.`);
    }, 850);
  };

  const prepareRmmSession = () => {
    if (!selectedFleetAsset || rmmSessionState === "preparing") return;
    clearTimeout(backendTimers.current.rmm);
    setRmmSessionState("preparing");
    setRmmNotice(`RMM_REMOTE_SESSION_REQUEST v1 is binding one customer, operator, asset, and short approval window.`);
    backendTimers.current.rmm = setTimeout(() => {
      setRmmSessionState("prepared");
      setRmmNotice(`Remote-session approval prepared for ${selectedFleetAsset.id}. No relay token was minted and no session was opened.`);
    }, 850);
  };

  const resolveSaltPreview = () => {
    if (!selectedFleetAsset || saltState === "resolving" || saltState === "running") return;
    clearTimeout(backendTimers.current.salt);
    runtimeSequence.current += 1;
    const snapshot = `TS-${8821 + runtimeSequence.current}`;
    setSaltSnapshotId(snapshot);
    setSaltState("resolving");
    setSaltEvents((current) => [{ time: "Now", event: "scope_resolving", detail: `${selectedCustomer.tenantId} · ${selectedFleetAsset.id}`, tone: "attention" }, ...current].slice(0, 8));
    backendTimers.current.salt = setTimeout(() => {
      setSaltState("preview");
      setSaltEvents((current) => [{ time: "Now", event: "scope_resolved", detail: `${snapshot} · 1 immutable asset · expires 02:00`, tone: "healthy" }, ...current].slice(0, 8));
    }, 700);
  };

  const dispatchSaltIntent = () => {
    if (!selectedFleetAsset || saltState !== "preview") return;
    clearTimeout(backendTimers.current.salt);
    runtimeSequence.current += 1;
    const jobId = `JOB-${7805 + runtimeSequence.current}`;
    setSaltState("running");
    setSaltEvents((current) => [{ time: "Now", event: "job_accepted", detail: `${jobId} · asynchronous · ${selectedSaltIntent.intent}`, tone: "attention" }, ...current].slice(0, 8));
    backendTimers.current.salt = setTimeout(() => {
      const interrupted = selectedFleetAsset.salt === "silent";
      const outcome = interrupted ? "Visibility interrupted" : selectedSaltIntent.id === "ping" ? "Responding" : "Filtered evidence";
      setSaltState(interrupted ? "inconclusive" : "returned");
      setSaltEvents((current) => [
        { time: "Now", event: interrupted ? "no_return" : "return_filtered", detail: interrupted ? "No Minion return · asset-down status not inferred" : `${selectedSaltIntent.returnShape} · approved fields only`, tone: interrupted ? "unknown" : "healthy" },
        { time: "Now", event: "interpretation", detail: "Evidence only · mutation none", tone: "healthy" },
        ...current,
      ].slice(0, 8));
      setSaltLedger((current) => [{ time: "Now", id: jobId, intent: selectedSaltIntent.intent, target: `${saltSnapshotId} · 1`, phase: "Returned", outcome }, ...current].slice(0, 10));
    }, 950);
  };

  const clearSaltPreview = () => {
    clearTimeout(backendTimers.current.salt);
    setSaltState("idle");
    setSaltEvents((current) => [{ time: "Now", event: "operation_cleared", detail: "Prepared scope cleared · nothing dispatched", tone: "unknown" }, ...current].slice(0, 8));
  };

  const selectCase = (caseId) => {
    clearTimeout(backendTimers.current.scan);
    clearTimeout(backendTimers.current.intent);
    setSelectedCaseId(caseId);
    setTargetLocked(true);
    setScanState("idle");
    setSelectedTimelineStep(0);
    setActiveIntent(null);
    setIntentState("idle");
    setJobNotice("");
    const caseRecord = technicianCases.find((item) => item.id === caseId);
    const boundFleetAsset = backofficeAssets.find((asset) => asset.id === caseRecord?.assetId);
    if (boundFleetAsset) {
      setSelectedCustomerId(boundFleetAsset.customerId);
      setSelectedFleetAssetId(boundFleetAsset.id);
    }
    clearFleetOperation();
  };

  const runScan = () => {
    if (scanState === "running" || intentState === "running" || !targetLocked) return;
    const caseSnapshot = selectedCase;
    clearTimeout(backendTimers.current.scan);
    setScanState("running");
    setJobNotice(`PB-2197 is resolving ${caseSnapshot.assetId} as a read-only target snapshot.`);
    backendTimers.current.scan = setTimeout(() => {
      setScanState("returned");
      setJobNotice(`${caseSnapshot.scanObservations} sanitized observations returned for ${caseSnapshot.assetId}. No change was made; the evidence still requires interpretation.`);
      appendCaseRecord(caseSnapshot.id, { time: "Now", title: "Read-only case check returned", detail: `${caseSnapshot.scanObservations} sanitized observations were attached for technician interpretation.`, evidence: "PB-2197 · bounded evidence · no mutation", state: "returned", intent: "PB-2197" });
      prependJobRecord({ status: "returned", title: "PB-2197 · Evidence returned", context: `${caseSnapshot.asset} · now`, detail: `${caseSnapshot.scanObservations} sanitized observations · no mutation`, note: `${caseSnapshot.assetId} · interpretation pending` });
    }, 1100);
  };

  const runIntent = (action) => {
    if (!targetLocked) return;
    const caseSnapshot = selectedCase;
    const requestKey = `${caseSnapshot.id}:${action.id}`;
    if (action.approval && submittedRequests[requestKey]) return;
    clearTimeout(backendTimers.current.scan);
    clearTimeout(backendTimers.current.intent);
    setScanState("idle");
    setActiveIntent(action);
    setIntentState("running");
    setJobNotice(`${action.intent} submitted as a typed intent. The server is resolving immutable tenant, object, catalog, and time bounds.`);
    backendTimers.current.intent = setTimeout(() => {
      if (action.approval) {
        const isChangeApproval = action.kind === "change_approval";
        setIntentState("review");
        setSubmittedRequests((current) => ({ ...current, [requestKey]: true }));
        setJobNotice(`${action.intent} ${isChangeApproval ? "prepared one scoped approval" : "recorded one scoped request"}. Nothing was dispatched and no access was granted.`);
        appendCaseRecord(caseSnapshot.id, { time: "Now", title: isChangeApproval ? "Scoped approval prepared" : "Request recorded", detail: `${action.label} is bound to ${caseSnapshot.assetId}. Nothing was dispatched.`, evidence: `${action.intent} · append-only request`, state: "recorded", intent: action.intent });
        prependJobRecord({ status: "review", title: `${action.intent} · Request recorded`, context: `${caseSnapshot.asset} · now`, detail: isChangeApproval ? "One-target approval · nothing dispatched" : "Review/handoff only · no mutation", note: `${caseSnapshot.assetId} · decision pending` });
      } else {
        setIntentState("returned");
        setJobNotice(`${action.intent} returned sanitized evidence. A return is not a verified resolution.`);
        appendCaseRecord(caseSnapshot.id, { time: "Now", title: `${action.label} returned`, detail: "The broker attached a sanitized read-only return. Independent verification remains separate.", evidence: `${action.intent} · no mutation`, state: "returned", intent: action.intent });
        prependJobRecord({ status: "returned", title: `${action.intent} · Evidence returned`, context: `${caseSnapshot.asset} · now`, detail: "Sanitized read-only return · no mutation", note: `${caseSnapshot.assetId} · interpretation pending` });
      }
    }, 1000);
  };

  const applyOverride = () => {
    if (!overrideReason.trim()) {
      setOverrideError("Add a reason before placing the policy hold.");
      return;
    }
    clearTimeout(backendTimers.current.scan);
    setPaused(true);
    setScanState("idle");
    setOverrideOpen(false);
    setOverrideError("");
    setPolicyNotice(`Pro Bit v1™ automated-change eligibility is on hold for ${overrideDuration} minutes. Read-only monitoring continues.`);
  };

  const resume = () => {
    setPaused(false);
    setOverrideReason("");
    setPolicyNotice("Action eligibility resumed. Queued work returned to review; nothing executed on resume.");
  };

  const openDeskView = (viewId) => {
    setDeskView(viewId);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("desk", viewId);
      window.history.replaceState({}, "", url);
    }
  };

  const renderCaseQueue = () => <div className="tech-case-queue">
    {technicianCases.map((item) => <button type="button" key={item.id} className={selectedCase.id === item.id ? "selected" : ""} onClick={() => selectCase(item.id)}>
      <span className={`tech-priority ${item.priority === "P2" ? "high" : item.priority === "REVIEW" ? "review" : ""}`} />
      <span><strong>{item.id}</strong><small>{item.title}</small><em>{item.status}</em></span>
      <time>{item.age}</time>
    </button>)}
  </div>;

  const renderProviderSideQuest = () => <section className="tech-provider-sidequest">
    <header><span className="sidequest-mark">SQ</span><span><strong>Print fleet bridge</strong><small>Capability discovery · not a live connector</small></span></header>
    <div><span><strong>KYOCERA KFS</strong><small>Fleet evidence + vendor workflow candidate</small></span><em>Partner/API contract to validate</em></div>
    <div><span><strong>Lexmark CFM v1</strong><small>Official read API documented</small></span><em>Tenant + regional access pending</em></div>
    <p>No generic restart, firmware, settings, SNMP SET, or browser-held device credentials.</p>
  </section>;

  const renderVerificationRail = () => <aside className="tech-verification-rail">
    <header><div><h2>Verification</h2><p><CheckCircle size={15} weight="fill" /> Verification path stable</p></div><span>{profile.progress}</span></header>
    <section className="tech-confidence-card">
      <small>Evidence confidence</small><strong>{profile.confidence}%</strong><div className="tech-score-track"><span style={{ width: `${profile.confidence}%` }} /></div>
      <p>Confidence supports review. It never grants authority.</p>
    </section>
    <section className="tech-check-list">
      <h3>Specialist checks</h3>
      {profile.checks.map(([name, score, state]) => <article key={name}><span><strong>{name}</strong><small>{state}</small></span><em className={score < 70 ? "attention" : ""}>{score}%</em><div className="tech-score-track"><span style={{ width: `${score}%` }} /></div></article>)}
    </section>
    <section className="tech-next-action">
      <p className="eyebrow">Next bounded action</p>
      <h3>{primaryAction.label}</h3>
      <p>{primaryAction.detail}</p>
      <code>{primaryAction.intent}</code>
      <button type="button" className="tech-primary-action" disabled={!targetLocked || primarySubmitted || intentState === "running"} onClick={() => runIntent(primaryAction)}><LockKey size={17} />{primarySubmitted ? "Request recorded" : intentState === "running" && activeIntent?.id === primaryAction.id ? "Preparing scope…" : primaryAction.kind === "change_approval" ? "Prepare scoped approval" : "Record bounded request"}</button>
      <button type="button" className="tech-secondary-action" onClick={() => setJobNotice(`${selectedCase.id} held in technician review. Monitoring and evidence collection continue.`)}>Hold for now</button>
    </section>
    <dl className="tech-scope-facts">
      <div><dt>Tenant scope</dt><dd>{selectedCase.tenantId}</dd></div>
      <div><dt>Immutable object</dt><dd>{selectedCase.assetId}</dd></div>
      <div><dt>Package authority</dt><dd>{selectedCase.packageAuthority}</dd></div>
    </dl>
    {renderProviderSideQuest()}
  </aside>;

  const assetStatusLabel = (status) => status === "online" ? "Online" : status === "review" ? "Needs review" : "Visibility interrupted";

  const renderCustomerTree = () => <div className="tech-customer-layout">
    <section className="tech-customer-tree-workspace">
      <header>
        <div><p className="eyebrow">Recursion Platform</p><h2>Customer ownership tree</h2><span>Tenant → site → enrolled asset</span></div>
        <span className="tech-demo-badge">DEMO DATA · FICTITIOUS TENANTS</span>
      </header>
      <div className="tech-tree-boundary"><ShieldCheck size={16} /><span><strong>Selection is context, not authority.</strong> Immutable tenant and asset IDs are re-resolved before any governed job.</span></div>
      <div className="tech-customer-tree" role="tree" aria-label="Fictitious Recursion customer hierarchy">
        <div className="tech-tree-root"><Buildings size={18} /><span><strong>Recursion</strong><small>{backofficeCustomers.length} customer tenants · {backofficeAssets.length} enrolled assets</small></span></div>
        {backofficeCustomers.map((customer) => {
          const customerExpanded = Boolean(expandedTree[customer.id]);
          const customerSelected = customer.id === selectedCustomer.id;
          const customerAssetCount = customer.sites.reduce((count, site) => count + site.assets.length, 0);
          return <section className="tech-tree-customer" key={customer.id}>
            <div className={`tech-tree-row customer ${customerSelected ? "selected" : ""}`}>
              <button type="button" className={`tech-tree-toggle ${customerExpanded ? "expanded" : ""}`} aria-label={`${customerExpanded ? "Collapse" : "Expand"} ${customer.name}`} onClick={() => toggleTreeNode(customer.id)}><ArrowRight size={14} /></button>
              <button type="button" className="tech-tree-select" role="treeitem" aria-expanded={customerExpanded} aria-selected={customerSelected} onClick={() => selectCustomer(customer)}><Buildings size={16} /><span><strong>{customer.name}</strong><small>{customer.tenantId} · {customer.tier}</small></span><em className={customer.health}>{customer.openCases} cases · {customerAssetCount} assets</em></button>
            </div>
            {customerExpanded && <div className="tech-tree-group" role="group">
              {customer.sites.map((site) => {
                const siteExpanded = Boolean(expandedTree[site.id]);
                const siteSelected = customerSelected && site.id === selectedFleetSite?.id;
                return <section className="tech-tree-site" key={site.id}>
                  <div className={`tech-tree-row site ${siteSelected ? "selected" : ""}`}>
                    <button type="button" className={`tech-tree-toggle ${siteExpanded ? "expanded" : ""}`} aria-label={`${siteExpanded ? "Collapse" : "Expand"} ${site.name}`} onClick={() => toggleTreeNode(site.id)}><ArrowRight size={13} /></button>
                    <button type="button" className="tech-tree-select" role="treeitem" aria-expanded={siteExpanded} aria-selected={siteSelected} onClick={() => selectFleetSite(customer, site)}><MapPin size={15} /><span><strong>{site.name}</strong><small>{site.location} · {site.relay}</small></span><em>{site.assets.length}</em></button>
                  </div>
                  {siteExpanded && <div className="tech-tree-assets" role="group">{site.assets.map((asset) => {
                    const AssetIcon = asset.platform === "Windows" ? WindowsLogo : asset.platform === "Linux" ? Stack : GlobeHemisphereWest;
                    const normalizedAsset = backofficeAssets.find((item) => item.id === asset.id);
                    const isSelected = asset.id === selectedFleetAsset?.id;
                    return <button type="button" role="treeitem" aria-selected={isSelected} className={isSelected ? "selected" : ""} key={asset.id} onClick={() => selectFleetAsset(normalizedAsset)}><AssetIcon size={15} /><span><strong>{asset.name}</strong><small>{asset.role} · {asset.id}</small></span><em className={asset.status}>{assetStatusLabel(asset.status)}</em></button>;
                  })}</div>}
                </section>;
              })}
            </div>}
          </section>;
        })}
      </div>
    </section>
    <aside className="tech-customer-inspector">
      <p className="eyebrow">Selected customer</p>
      <h2>{selectedCustomer.name}</h2>
      <span>{selectedCustomer.tier}</span>
      <dl><div><dt>Tenant ID</dt><dd>{selectedCustomer.tenantId}</dd></div><div><dt>Sites</dt><dd>{selectedCustomer.sites.length}</dd></div><div><dt>Enrolled assets</dt><dd>{customerAssets.length}</dd></div><div><dt>Open cases</dt><dd>{selectedCustomer.openCases}</dd></div></dl>
      {selectedFleetAsset && <section className="tech-selected-asset-card"><small>Selected immutable asset</small><strong>{selectedFleetAsset.name}</strong><span>{selectedFleetAsset.id}</span><p>{selectedFleetAsset.role} · {selectedFleetAsset.os}</p><em className={selectedFleetAsset.status}><span className="status-dot" /> {assetStatusLabel(selectedFleetAsset.status)}</em></section>}
      <div className="tech-customer-jumps"><button type="button" onClick={() => openDeskView("rmm")}><HardDrives size={17} /> Open customer in RMM <ArrowRight size={15} /></button><button type="button" onClick={() => openDeskView("salt")}><Key size={17} /> Open selected asset in SaltCLI <ArrowRight size={15} /></button></div>
      <p className="tech-inspector-footnote"><LockKey size={14} /> This hierarchy is fabricated for the prototype. Customer names, identifiers, sites, and devices are not production records.</p>
    </aside>
  </div>;

  const renderRmmView = () => <div className="tech-rmm-layout">
    <section className="tech-rmm-workspace">
      <header className="tech-rmm-header"><div><h2>Managed endpoints</h2><p>Windows, Linux, and macOS inventory in the selected customer scope.</p></div><button type="button" onClick={runRmmRefresh} disabled={rmmState === "running"}>{rmmState === "running" ? <CircleNotch className="spin" size={16} /> : <ArrowsClockwise size={16} />}{rmmState === "running" ? "Refreshing" : "Refresh inventory"}</button></header>
      <section className="tech-rmm-metrics"><article><strong>{customerAssets.length}</strong><span>Managed assets</span></article><article><strong>{onlineAssetCount}</strong><span>Online</span></article><article className={reviewAssetCount ? "attention" : ""}><strong>{reviewAssetCount}</strong><span>Needs review</span></article><article><strong>{interruptedAssetCount}</strong><span>Visibility interrupted</span></article></section>
      <div className="tech-rmm-boundary"><ShieldCheck size={16} /><span>Presence and telemetry are read-only evidence. Missing visibility is not proof that a device is down.</span></div>
      <div className="tech-rmm-filters">
        <label><span>Find asset</span><input value={rmmQuery} onChange={(event) => setRmmQuery(event.target.value)} placeholder="Name, role, site, or asset ID" /></label>
        <label><span>Platform</span><select value={rmmPlatform} onChange={(event) => setRmmPlatform(event.target.value)}><option value="all">All platforms</option><option value="Windows">Windows</option><option value="Linux">Linux</option><option value="macOS">macOS</option></select></label>
        <label><span>Status</span><select value={rmmStatus} onChange={(event) => setRmmStatus(event.target.value)}><option value="all">All statuses</option><option value="online">Online</option><option value="review">Needs review</option><option value="offline">Visibility interrupted</option></select></label>
      </div>
      <div className="tech-rmm-scroll"><table className="tech-rmm-table">
        <thead><tr><th>Asset</th><th>Platform</th><th>Status</th><th>Last seen</th><th>Site</th><th>Salt Minion</th></tr></thead>
        <tbody>{filteredRmmAssets.length ? filteredRmmAssets.map((asset) => <tr key={asset.id} className={selectedFleetAsset?.id === asset.id ? "selected" : ""} tabIndex={0} aria-selected={selectedFleetAsset?.id === asset.id} onClick={() => selectFleetAsset(asset)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectFleetAsset(asset); } }}><td><strong>{asset.name}</strong><small>{asset.id} · {asset.role}</small></td><td><strong>{asset.platform}</strong><small>{asset.os}</small></td><td><span className={`tech-rmm-status ${asset.status}`}>{assetStatusLabel(asset.status)}</span></td><td><strong>{asset.lastSeen}</strong><small>Evidence age</small></td><td><strong>{asset.site}</strong><small>{asset.location}</small></td><td><strong>{asset.salt === "responding" ? "Responding" : "Silent"}</strong><small>{asset.minion}</small></td></tr>) : <tr><td colSpan={6} className="tech-rmm-empty">No assets match these filters.</td></tr>}</tbody>
      </table></div>
    </section>
    <aside className="tech-rmm-inspector">
      <p className="eyebrow">Selected endpoint</p>
      {selectedFleetAsset && <><h2>{selectedFleetAsset.name}</h2><span className={`tech-rmm-status ${selectedFleetAsset.status}`}>{assetStatusLabel(selectedFleetAsset.status)}</span>
        <dl><div><dt>Tenant</dt><dd>{selectedFleetAsset.tenantId}</dd></div><div><dt>Immutable asset</dt><dd>{selectedFleetAsset.id}</dd></div><div><dt>Site</dt><dd>{selectedFleetAsset.site}</dd></div><div><dt>Address</dt><dd>{selectedFleetAsset.ip}</dd></div><div><dt>Salt binding</dt><dd>{selectedFleetAsset.minion}</dd></div><div><dt>Package authority</dt><dd>{selectedFleetAsset.packageManager}</dd></div><div><dt>EDR</dt><dd>{selectedFleetAsset.edr}</dd></div></dl>
        <section className="tech-rmm-actions"><h3>Read-only evidence</h3><button type="button" onClick={() => runRmmEvidence("RMM_ASSET_INVENTORY_VIEW v1")}><FlowArrow size={16} /> View inventory evidence</button><button type="button" onClick={() => runRmmEvidence("RMM_LAST_SEEN_COMPARE v1")}><ClockCounterClockwise size={16} /> Compare last-known telemetry</button>{selectedFleetAsset.salt === "silent" && <button type="button" onClick={() => runRmmEvidence("SITE_RELAY_VERIFY v1")}><CloudCheck size={16} /> Verify independent site relay</button>}</section>
        <section className="tech-rmm-session"><h3>Remote session</h3><p>Customer approval and an enrolled relay are required. No token or credential is exposed in the browser.</p><button type="button" disabled={rmmSessionState === "preparing" || rmmSessionState === "prepared"} onClick={prepareRmmSession}><LockKey size={16} /> {rmmSessionState === "preparing" ? "Preparing request" : rmmSessionState === "prepared" ? "Approval prepared" : "Prepare session request"}</button></section>
        <button type="button" className="tech-rmm-open-salt" onClick={() => openDeskView("salt")}><Key size={16} /> Open governed SaltCLI <ArrowRight size={15} /></button>
      </>}
    </aside>
  </div>;

  const renderSaltView = () => <div className="tech-salt-layout">
    <section className="tech-salt-catalog">
      <header><p className="eyebrow">Allowlisted catalog</p><h2>Salt intents</h2><span>Selecting an intent does not dispatch it.</span></header>
      <div>{saltCommandTemplates.map((intent) => <button type="button" key={intent.id} className={selectedSaltIntent.id === intent.id ? "selected" : ""} onClick={() => { if (saltState !== "idle") clearSaltPreview(); setSelectedSaltIntentId(intent.id); }}><span><strong>{intent.label}</strong><code>{intent.fun}</code></span><small>{intent.description}</small><em><CheckCircle size={13} /> Read only</em></button>)}</div>
      <p className="tech-salt-catalog-note"><LockKey size={14} /> No prompt, free-form target, arguments, credentials, event payload, or arbitrary module input.</p>
    </section>
    <section className="tech-salt-console">
      <header><div><p className="eyebrow">Locked scope</p><h2>{selectedCustomer.name} / {selectedFleetAsset?.site} / {selectedFleetAsset?.name}</h2><span>{selectedCustomer.tenantId} · {selectedFleetAsset?.id}</span></div><span className="tech-demo-badge">PROTOTYPE · SIMULATED BROKER</span></header>
      <div className="tech-salt-guardrail"><ShieldCheck size={16} /> CATALOG ONLY · SERVER-RESOLVED TARGETS · FILTERED RETURNS · NO CREDENTIALS</div>
      <section className={`tech-salt-preview ${saltState}`}>
        <header><span><strong>{selectedSaltIntent.label}</strong><small>{selectedSaltIntent.intent}</small></span><em>{saltState === "idle" ? "Not resolved" : saltState === "resolving" ? "Resolving" : saltState === "preview" ? "Preview ready" : saltState === "running" ? "Job accepted" : saltState === "inconclusive" ? "Inconclusive return" : "Sanitized return"}</em></header>
        <dl><div><dt>Tenant trust cell</dt><dd>{selectedCustomer.tenantId}</dd></div><div><dt>Immutable object</dt><dd>{selectedFleetAsset?.id}</dd></div><div><dt>Bound Minion</dt><dd>{selectedFleetAsset?.minion}</dd></div><div><dt>Catalog function</dt><dd>{selectedSaltIntent.fun}</dd></div><div><dt>Target snapshot</dt><dd>{saltState === "idle" ? "Resolve required" : `${saltSnapshotId} · count 1`}</dd></div><div><dt>Filtered return</dt><dd>{selectedSaltIntent.returnShape}</dd></div><div><dt>Timeout</dt><dd>15 sec · guarded stop</dd></div><div><dt>Package authority</dt><dd>{selectedFleetAsset?.packageManager}</dd></div></dl>
        <p><LockKey size={14} /> {saltState === "preview" ? "Nothing has been dispatched. The snapshot expires in two minutes." : "The browser cannot change the resolved target, function, arguments, or return filter."}</p>
        <div className="tech-salt-preview-actions">{saltState === "preview" ? <button type="button" className="primary" onClick={dispatchSaltIntent}><FlowArrow size={16} /> Dispatch read-only job</button> : <button type="button" className="primary" disabled={saltState === "resolving" || saltState === "running"} onClick={resolveSaltPreview}>{saltState === "resolving" ? <CircleNotch className="spin" size={16} /> : <Key size={16} />}{saltState === "resolving" ? "Resolving scope" : saltState === "running" ? "Awaiting filtered return" : "Resolve target & preview"}</button>}<button type="button" onClick={clearSaltPreview} disabled={saltState === "idle"}>Clear prepared operation</button></div>
      </section>
      <section className="tech-salt-stream"><header><h3>Filtered return stream</h3><span><span className="status-dot" /> Connected</span></header><div>{saltEvents.map((event, index) => <p key={`${event.time}-${event.event}-${index}`} className={event.tone}><time>{event.time}</time><strong>{event.event}</strong><span>{event.detail}</span></p>)}</div></section>
    </section>
    <aside className="tech-salt-rail">
      <section><p className="eyebrow">Target binding</p><h2>{selectedFleetAsset?.name}</h2><span>{selectedFleetAsset?.os}</span><dl><div><dt>Asset</dt><dd>{selectedFleetAsset?.id}</dd></div><div><dt>Minion</dt><dd>{selectedFleetAsset?.minion}</dd></div><div><dt>Presence</dt><dd>{selectedFleetAsset?.salt}</dd></div><div><dt>Approved service</dt><dd>{selectedFleetAsset?.service}</dd></div></dl>{selectedFleetAsset?.salt === "silent" && <button type="button" onClick={() => openDeskView("rmm")}><CloudCheck size={15} /> Open relay evidence in RMM</button>}</section>
      <section className="tech-salt-ledger"><header><h3>Governed job ledger</h3><span>{saltLedger.length}</span></header>{saltLedger.map((item) => <article key={`${item.id}-${item.time}`}><div><time>{item.time}</time><strong>{item.id}</strong><em>{item.phase}</em></div><p>{item.intent}</p><span>{item.target} · {item.outcome}</span></article>)}</section>
      <p className="tech-salt-rail-note"><ShieldCheck size={14} /> A Salt return is evidence—not verification, authorization, or package-management authority.</p>
    </aside>
  </div>;

  return (
    <section className={`tech-desk-shell tech-desk-${deskView}`}>
      <aside className="tech-desk-sidebar">
        <div className="tech-desk-brand"><strong>RECURSION</strong><span>IT BACKOFFICE</span></div>
        <nav className="tech-desk-nav" aria-label="IT BackOffice views">
          {deskViews.map(({ id, label, detail, icon: Icon }) => <button type="button" key={id} className={deskView === id ? "selected" : ""} aria-current={deskView === id ? "page" : undefined} onClick={() => openDeskView(id)}><Icon size={19} weight="light" /><span><strong>{label}</strong><small>{detail}</small></span></button>)}
        </nav>
        {caseDesk ? <section className="tech-active-cases">
          <header><span>Active cases</span><strong>{technicianCases.length}</strong></header>
          {renderCaseQueue()}
        </section> : <section className="tech-fleet-scope">
          <header><span>Fleet scope</span><strong>{customerAssets.length}</strong></header>
          <p>{selectedCustomer.name}<small>{selectedCustomer.tenantId}</small></p>
          <span><span className="status-dot" /> {onlineAssetCount} online</span>
          <span className={reviewAssetCount ? "attention" : ""}>{reviewAssetCount} review · {interruptedAssetCount} visibility interrupted</span>
          {selectedFleetAsset && <em>{selectedFleetAsset.name}<small>{selectedFleetAsset.id}</small></em>}
        </section>}
        <section className="tech-surface-map">
          <p>Serves both client surfaces</p>
          <span>End-user workspace</span>
          <span>Customer admin · monitor + recovery</span>
        </section>
        <button type="button" className="tech-calibration" onClick={() => setQuoteIndex((quoteIndex + 1) % operatorNotes.length)} title={operatorQuote.text}><span>OPS</span><em>“{operatorQuote.text}”</em></button>
        <div className="tech-operator"><span className="avatar">TN</span><span><strong>Taylor Ng</strong><small>Support Engineer · JIT</small></span></div>
        <button type="button" className="tech-exit" onClick={onExit}><ArrowRight size={15} /> Customer surfaces</button>
      </aside>

      <main className="tech-desk-stage">
        <header className="tech-commandbar">
          <div><p className="eyebrow">{caseDesk ? selectedCase.tenant : selectedCustomer.name} · governed operations</p><h1>{deskHeading}</h1><span>{deskSubtitle}</span></div>
          <div className="tech-command-actions">
            <time dateTime="2026-09-05T11:24:00-04:00">Data as of&nbsp; Sep 5, 2026&nbsp; 11:24 AM</time>
            {caseDesk ? <><button type="button" onClick={runScan} disabled={scanState === "running" || intentState === "running" || !targetLocked}>{scanState === "running" ? <CircleNotch className="spin" size={17} /> : <ArrowsClockwise size={17} />}{scanState === "running" ? "Checking" : "Read-only check"}</button>
              {paused ? <button type="button" className="attention" onClick={resume}><CheckCircle size={17} /> Resume</button> : <button type="button" onClick={() => setOverrideOpen(true)}><LockKey size={17} /> Manual override</button>}</> : <span className="tech-scope-lock"><LockKey size={15} /> {selectedCustomer.tenantId}</span>}
          </div>
        </header>

        <div className="tech-guardrail-bar"><ShieldCheck size={16} /><strong>SALT MVP · INTERNAL</strong><span>Typed intents</span><span>Server-resolved targets</span><span>Filtered returns</span><span>Company-managed packages</span><em><Key size={14} /> JIT expires 11:15 AM</em></div>
        {paused && <div className="tech-hold-banner"><LockKey size={17} /><span><strong>Pro Bit v1™ change-eligibility hold</strong><small>Read-only monitoring and evidence collection continue.</small></span><button type="button" onClick={resume}>Resume</button></div>}
        {policyNotice && <div className="tech-inline-notice attention" role="status">{policyNotice}</div>}
        {jobNotice && <div className="tech-inline-notice" role="status">{jobNotice}</div>}
        {rmmNotice && deskView === "rmm" && <div className="tech-inline-notice" role="status">{rmmNotice}</div>}

        {deskView === "customers" && renderCustomerTree()}
        {deskView === "rmm" && renderRmmView()}
        {deskView === "salt" && renderSaltView()}

        {deskView === "queue" && <div className="tech-queue-layout">
          <section className="tech-case-dossier">
            <header className="tech-case-header">
              <div><span className={`tech-priority ${selectedCase.priority === "P2" ? "high" : selectedCase.priority === "REVIEW" ? "review" : ""}`} /><strong>{selectedCase.priority}</strong><span>Opened {selectedCase.age} ago</span><span>Updated 1m ago</span></div>
              <p><User size={15} /> Assigned to you <span>•••</span></p>
            </header>
            <section className="tech-requester"><span>{profile.initials}</span><div><strong>{profile.requester}</strong><small>{profile.email} · {selectedCase.tenant}</small></div></section>
            <section className="tech-case-summary"><h2>{selectedCase.title}</h2><p>{selectedCase.summary}</p></section>
            <dl className="tech-case-metadata">
              <div><dt>Environment</dt><dd>{selectedCase.platform}</dd></div><div><dt>Bound object</dt><dd>{selectedCase.asset}<small>{selectedCase.assetId}</small></dd></div><div><dt>Location</dt><dd>{profile.location}</dd></div><div><dt>Impact</dt><dd>{profile.impact}</dd></div>
            </dl>
            <section className="tech-evidence-section">
              <header><h3>Evidence</h3><button type="button" onClick={() => setDeskView("signals")}>View all evidence <ArrowRight size={14} /></button></header>
              <div className="tech-evidence-list">
                {(matchingSignals.length ? matchingSignals : technicianSignals.slice(0, 3)).slice(0, 4).map((item) => <article key={item.id}><span className={`evidence-icon ${item.tone}`}><FlowArrow size={17} /></span><span><strong>{item.signal}</strong><small>{item.source} · {item.observation}</small></span><em className={item.tone}><CheckCircle size={14} /> {item.confidence}</em></article>)}
              </div>
            </section>
            <section className="tech-activity-section">
              <header><h3>Recent activity</h3><button type="button" onClick={() => setDeskView("timeline")}>View timeline <ArrowRight size={14} /></button></header>
              <div>{caseTimeline.slice(-3).reverse().map((step) => <p key={step.runtimeId || `${step.time}-${step.title}`}><time>{step.time}</time><span><strong>{step.title}</strong><small>{step.evidence}</small></span></p>)}</div>
            </section>
            <footer><span>Case ID&nbsp; {selectedCase.id}</span><span>Source&nbsp; client surfaces</span><span>Tenant&nbsp; {selectedCase.tenant}</span><span>Target&nbsp; {targetLocked ? "locked · 1" : "none"}</span></footer>
          </section>
          {renderVerificationRail()}
        </div>}

        {deskView === "timeline" && <div className="tech-timeline-layout">
          <section className="tech-timeline-workspace">
            <header><div><p><span className="status-dot" /> Active</p><h2>{selectedCase.title}</h2><small>Created Sep 5, 2026 · Requester {profile.email} · Object {selectedCase.assetId}</small></div><span className="policy-version">{selectedCase.status}</span></header>
            <nav><button className="selected" type="button">Live evidence</button><button type="button" onClick={() => setDeskView("queue")}>Incident details</button></nav>
            <div className="tech-live-timeline">
              {caseTimeline.map((step, index) => <button type="button" key={step.runtimeId || `${step.time}-${step.title}`} className={`${step.state} ${selectedTimelineStep === index ? "selected" : ""}`} onClick={() => setSelectedTimelineStep(index)}>
                <time>{step.time}</time><span className="timeline-node">{step.state === "verified" ? <CheckCircle size={18} weight="fill" /> : step.state === "attention" ? <LockKey size={17} /> : <span />}</span><span><strong>{step.title}</strong><small>{step.detail}</small><em>{step.evidence}</em></span><b>{step.state === "verified" ? "✓" : step.state === "attention" ? "!" : ""}</b>
              </button>)}
            </div>
            {timelineStep && <section className={`tech-selected-record ${timelineStep.state}`}><span><strong>{timelineStep.title}</strong><small>{timelineStep.detail}</small></span><em>{timelineStep.evidence}</em>{timelineAction && <button type="button" disabled={Boolean(submittedRequests[`${selectedCase.id}:${timelineAction.id}`]) || intentState === "running"} onClick={() => runIntent(timelineAction)}>{submittedRequests[`${selectedCase.id}:${timelineAction.id}`] ? "Request recorded" : timelineStep.actionLabel}</button>}</section>}
            <footer><span><span className="status-dot" /> Live · signal stream connected</span><span><CheckCircle size={14} /> Verification path stable</span><time>Last update 11:24:21 AM</time></footer>
          </section>
          {renderVerificationRail()}
        </div>}

        {deskView === "signals" && <div className="tech-triage-layout">
          <section className="tech-triage-workspace">
            <header><h2>Needs review <span>{technicianCases.length}</span></h2><div><span>Tenant: Davis Law</span><span>Cases, not raw jobs</span></div></header>
            <div className="tech-triage-scroll"><table className="tech-triage-table">
              <thead><tr><th>Priority</th><th>Case ID</th><th>Issue</th><th>Verification</th><th>Confidence</th><th>Owner</th><th>Updated</th></tr></thead>
              <tbody>{technicianCases.map((item) => { const rowProfile = caseProfiles[item.id] || profile; return <tr key={item.id} className={selectedCase.id === item.id ? "selected" : ""} tabIndex={0} aria-selected={selectedCase.id === item.id} onClick={() => selectCase(item.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectCase(item.id); } }}><td><span className={`tech-priority ${item.priority === "P2" ? "high" : item.priority === "REVIEW" ? "review" : ""}`} />{item.priority}</td><td>{item.id}</td><td>{item.title}</td><td><div className="tech-mini-progress"><span style={{ width: `${rowProfile.confidence}%` }} /></div><small>{rowProfile.progress}</small></td><td>{rowProfile.confidence}%</td><td>Taylor Ng</td><td>{item.age} ago</td></tr>; })}</tbody>
            </table></div>
            <section className="tech-expanded-case">
              <header><div><h2>{selectedCase.id} <span>{selectedCase.title}</span></h2><p>{selectedCase.priority} priority · {selectedCase.status}</p></div><button type="button" onClick={() => setDeskView("queue")}>Open dossier <ArrowRight size={14} /></button></header>
              <nav><button type="button" className="selected">Overview</button><button type="button" onClick={() => setDeskView("timeline")}>Evidence</button><button type="button" onClick={() => setDeskView("queue")}>Actions</button><button type="button" onClick={() => setDeskView("timeline")}>Activity</button></nav>
              <div className="tech-expanded-grid">
                <section><dl><div><dt>Requester</dt><dd>{profile.requester}<small>{profile.email}</small></dd></div><div><dt>Environment</dt><dd>{selectedCase.asset}<small>{selectedCase.platform}</small></dd></div><div><dt>Location</dt><dd>{profile.location}<small>{selectedCase.site}</small></dd></div></dl><p>{selectedCase.summary}</p><div className="tech-recommended"><span>Recommended next step</span><strong>{primaryAction.label}</strong><small>{primaryAction.kind === "change_approval" ? "Prepare only · authorization remains separate" : "Read-only evidence"}</small></div></section>
                <section className="tech-progress-steps"><div><span className="done">✓</span><span className="done">✓</span><span className="done">✓</span><span className="active">4</span><span>5</span></div>{selectedCase.planeSteps.map((step, index) => <p key={step}><span>{index + 1}</span><strong>{step}</strong><em>{index < 3 ? "Complete" : index === 3 ? "In progress" : "Pending"}</em></p>)}</section>
                <aside><div><span>Confidence</span><strong>{profile.confidence}%</strong><div className="tech-score-track"><span style={{ width: `${profile.confidence}%` }} /></div></div><p><CheckCircle size={15} /> Verification path stable</p><p><ShieldCheck size={15} /> Risk posture: bounded</p><small>{selectedCase.boundaryNote}</small></aside>
              </div>
              <footer><span>Verification&nbsp; {profile.progress}</span><span>Next&nbsp; {primaryAction.label}</span><span>Oversight required for action</span></footer>
            </section>
          </section>
          <aside className="tech-oversight-rail">
            <h2>Oversight</h2>
            <section><small>Safety posture</small><strong><ShieldCheck size={19} /> Good</strong><p><span className="status-dot" /> Verification path stable</p></section>
            <section><small>Signal health</small><strong><FlowArrow size={19} /> High</strong><p>All evidence pipelines operating</p></section>
            <section><small>Specialist capacity</small><strong><User size={19} /> Available</strong><p>3 of 5 online</p></section>
            <section className="tech-pending-list"><header><span>Pending requests</span><strong>{Object.keys(submittedRequests).length || 3}</strong></header>{technicianCases.slice(0, 3).map((item) => <button type="button" key={item.id} onClick={() => selectCase(item.id)}><strong>{item.id}</strong><span>{item.title}</span><small>Review bounded request</small></button>)}</section>
            {renderProviderSideQuest()}
            <section className="tech-job-ledger"><small>Recent governed returns</small>{runtimeJobLedger.length ? runtimeJobLedger.map((item) => <p key={item.runtimeId}><strong>{item.title}</strong><span>{item.note}</span></p>) : <p><strong>JOB-7805 · Evidence returned</strong><span>No mutation · interpretation pending</span></p>}</section>
          </aside>
        </div>}
      </main>
      {overrideOpen && <OverrideDialog reason={overrideReason} duration={overrideDuration} error={overrideError} onReasonChange={(value) => { setOverrideReason(value); setOverrideError(""); }} onDurationChange={setOverrideDuration} onClose={() => { setOverrideOpen(false); setOverrideError(""); }} onApply={applyOverride} />}
    </section>
  );
}

function RecoveryPanel() {
  const [mode, setMode] = useState("file");
  const [fileName, setFileName] = useState("Client-Matter-Status.xlsx");
  const [fileState, setFileState] = useState("idle");
  const [outageState, setOutageState] = useState("idle");
  const [drState, setDrState] = useState("idle");
  const [failbackState, setFailbackState] = useState("idle");
  const [fileAssistState, setFileAssistState] = useState("available");
  const [p1States, setP1States] = useState({ outage: "eligible", disaster: "eligible" });
  const recoveryTimers = useRef([]);

  useEffect(() => () => recoveryTimers.current.forEach(clearTimeout), []);
  const recoveryLater = (callback, ms) => {
    const timer = setTimeout(callback, ms);
    recoveryTimers.current.push(timer);
  };

  const searchRecovery = (event) => {
    event.preventDefault();
    if (!fileName.trim()) return;
    recoveryTimers.current.forEach(clearTimeout);
    recoveryTimers.current = [];
    setFileState("searching");
    recoveryLater(() => setFileState("found"), 1300);
  };

  const restoreCopy = () => {
    setFileState("restoring");
    recoveryLater(() => setFileState("restored"), 1500);
  };

  const runReadiness = () => {
    setOutageState("checking");
    recoveryLater(() => setOutageState("ready"), 1500);
  };

  const requestShutdown = () => setOutageState("approval");
  const requestDrAssessment = () => {
    setDrState("checking");
    recoveryLater(() => setDrState("ready"), 1500);
  };
  const assessFailback = () => {
    setFailbackState("checking");
    recoveryLater(() => setFailbackState("ready"), 1400);
  };

  const resetFileRecovery = () => {
    setFileState("idle");
    setFileName("Client-Matter-Status.xlsx");
  };

  const p1State = p1States[mode] || "eligible";
  const setP1State = (nextState) => setP1States((current) => ({ ...current, [mode]: nextState }));

  const recoveryModes = [
    { id: "file", label: "Recover a file", severity: "P3", detail: "REC-3041 · document only" },
    { id: "outage", label: "Prepare for outage", severity: "P1", detail: "WATCH-118 · separate case" },
    { id: "disaster", label: "DR Operations", severity: "P1", detail: "Separate P1 case only" },
  ];

  return (
    <section className="proactive-page recovery-page">
      <header className="proactive-header recovery-header">
        <div>
          <p className="eyebrow">Davis Law · Recovery operations</p>
          <h1>Recovery &amp; Continuity</h1>
          <p>Separate recovery paths with independent authority. A file request never escalates into disaster recovery.</p>
        </div>
        <div className="proactive-header-status">
          <span className="prototype-badge">Prototype · no recovery action is live</span>
          <span className="protected-status"><span className="status-dot" /> Protection sources verified</span>
        </div>
      </header>

      <div className="recovery-case-switch-label"><strong>Independent case types</strong><span>Changing views never promotes or expands the authority of an existing case.</span></div>
      <nav className="recovery-mode-nav" aria-label="Independent recovery case types">
        {recoveryModes.map((item) => <button type="button" key={item.id} className={mode === item.id ? "selected" : ""} onClick={() => setMode(item.id)}>
          <span className={`severity-badge ${item.severity === "P1" ? "p1" : ""}`}>{item.severity}</span>
          <span><strong>{item.label}</strong><small>{item.detail}</small></span>
          <ArrowRight size={18} />
        </button>)}
      </nav>

      <div className="recovery-layout">
        <section className="recovery-workspace">
          {mode === "file" && <>
            <header className="recovery-case-header">
              <div><p className="eyebrow">P3 · Item recovery</p><h2>“Help—I deleted my Excel file.”</h2><p>Find the safest available copy first. The original location stays untouched until the recovered file is verified and the user approves replacement.</p></div>
              <span className="case-number">REC-3041</span>
            </header>

            <section className="file-scope-lock" aria-label="File recovery safety boundary">
              <CheckCircle size={24} weight="fill" />
              <div><strong>File Recovery Only</strong><small>This case can search, stage, and verify one document. It has no disaster-recovery authority.</small></div>
              <dl><div><dt>Environment</dt><dd>Normal</dd></div><div><dt>DR declaration</dt><dd>None</dd></div><div><dt>Failover</dt><dd>Not armed</dd></div><div><dt>Site controls</dt><dd>Unchanged</dd></div></dl>
            </section>

            {fileState === "idle" ? <form className="file-recovery-form" onSubmit={searchRecovery}>
              <label htmlFor="recovery-file">File name<input id="recovery-file" value={fileName} onChange={(event) => setFileName(event.target.value)} /></label>
              <label>Last known location<input value="OneDrive · Jordan Davis · Client Matters" readOnly /></label>
              <label>Last known good time<input value="Today, before 10:30 AM" readOnly /></label>
              <button className="primary-action" type="submit"><ArrowsClockwise size={19} /> Search approved recovery sources</button>
            </form> : <div className="file-recovery-results" aria-live="polite">
              <div className="recovery-progress-line"><span className={fileState === "searching" ? "pulse-dot" : "status-dot"} /><strong>{fileState === "searching" ? "Searching approved recovery sources…" : fileState === "found" ? "3 recovery points found" : fileState === "restoring" ? "Restoring a safe copy…" : "Safe copy restored and verified"}</strong></div>
              {fileState !== "searching" && <div className="recovery-source-list">
                <article className="recommended"><div><CloudCheck size={21} /><span><strong>OneDrive version history</strong><small>Today · 10:18 AM · 12 minutes before deletion</small></span></div><span className="source-state">Recommended</span></article>
                <article><div><HardDrives size={21} /><span><strong>Veeam file-level recovery</strong><small>Today · 6:00 AM · verified restore point</small></span></div><span className="source-state">Available</span></article>
                <article><div><Stack size={21} /><span><strong>FILESERV storage snapshot</strong><small>Today · 2:00 AM · approved snapshot source</small></span></div><span className="source-state">Available</span></article>
              </div>}
              {fileState === "found" && <button className="primary-action restore-copy-action" type="button" onClick={restoreCopy}><CheckSquare size={19} /> Restore recommended version as a copy</button>}
              {fileState === "restoring" && <div className="restore-verification"><CircleNotch className="spin" size={19} /><span><strong>Verifying the recovered copy</strong><small>Opening the workbook, recording its hash, checking malware status, and preserving ownership and permissions.</small></span></div>}
              {fileState === "restored" && <div className="restore-complete"><CheckCircle size={23} weight="fill" /><span><strong>RESTORED_Client-Matter-Status.xlsx</strong><small>Workbook opened successfully · hash recorded · permissions preserved · original file unchanged</small></span><button type="button" onClick={() => setFileState("confirmed")}>Confirm recovered copy</button></div>}
              {fileState === "confirmed" && <div className="restore-complete confirmed"><ShieldCheck size={23} weight="fill" /><span><strong>User confirmed the recovered copy</strong><small>The incident is ready to close. Replacing an existing production file would remain a separate approved action.</small></span><button type="button" onClick={resetFileRecovery}>New recovery</button></div>}
            </div>}

            <section className="recovery-boundary-note"><LockKey size={20} /><div><strong>Provider-native restore first</strong><p>Use OneDrive/SharePoint, Veeam, or the approved snapshot interface. If transport is required, use governed SMB or SFTP/SCP through a staging location—never ordinary plaintext FTP and never an unverified overwrite.</p></div></section>
          </>}

          {mode === "outage" && <>
            <header className="recovery-case-header">
              <div><p className="eyebrow">P1 · Site continuity candidate</p><h2>Hurricane warning · Main office</h2><p>Weather starts readiness checks. It never declares a disaster or shuts down systems by itself.</p></div>
              <span className="case-number yellow-copy">WATCH-118</span>
            </header>

            <section className="power-readiness-grid" aria-label="Power readiness">
              <article><span>Utility</span><strong>Stable</strong><small>Commercial power present</small></article>
              <article><span>Networked UPS</span><strong className="teal-copy">47 min</strong><small>Battery runtime · 38% load</small></article>
              <article><span>Shutdown model</span><strong>18 min</strong><small>Plus 10-minute safety margin</small></article>
              <article><span>Management path</span><strong className="teal-copy">Verified</strong><small>UPS card · BMC · site relay</small></article>
            </section>

            <div className="power-language-note"><ShieldChevron size={21} /><span><strong>UPS control, not server PSU control</strong><small>Power-supply health is read-only hardware evidence. Orderly shutdown is coordinated through the OS, hypervisor, BMC, and the networked UPS management path.</small></span></div>

            <section className="shutdown-plan">
              <header className="panel-heading"><div><h2>Graceful shutdown plan</h2><p>Dependencies stop in order while management, storage, and network control stay available until the end.</p></div><span className="policy-version">CONT-2.1</span></header>
              <div className="shutdown-steps">
                {["Notify users and quiesce new work", "Stop application services", "Checkpoint databases and file services", "Shut down guests, then hypervisor hosts", "Confirm storage is clean", "Keep network, UPS control, and site relay alive"].map((step, index) => <p key={step} className={outageState === "ready" || outageState === "approval" ? "verified" : ""}><span>{index + 1}</span>{step}{(outageState === "ready" || outageState === "approval") && <Check size={15} />}</p>)}
              </div>
              {outageState === "checking" && <div className="readiness-status"><CircleNotch className="spin" size={19} /> Checking runtime, dependencies, backups, replication, and the independent management path…</div>}
              {outageState === "ready" && <div className="readiness-status success"><CheckCircle size={19} weight="fill" /> Readiness verified. Current runtime exceeds the modeled shutdown duration plus safety margin.</div>}
              {outageState === "approval" && <div className="readiness-status approval"><LockKey size={19} /> Controlled shutdown requested. An authorized incident commander and P1 operator must approve before execution.</div>}
              <div className="shutdown-actions"><button className="secondary-action" type="button" onClick={runReadiness} disabled={outageState === "checking"}>{outageState === "checking" ? <CircleNotch className="spin" size={19} /> : <ArrowsClockwise size={19} />} Run readiness check</button><button className="primary-action" type="button" onClick={requestShutdown} disabled={outageState !== "ready"}><LockKey size={19} /> Request controlled shutdown</button></div>
            </section>
          </>}

          {mode === "disaster" && (drState !== "preview" ? <>
            <header className="recovery-case-header">
              <div><p className="eyebrow">P1 · Restricted operation</p><h2>No disaster has been declared</h2><p>Production is operating normally. DR assessment is a separate incident-command workflow and cannot be reached from a file-recovery case.</p></div>
              <span className="case-number">NO DR CASE OPEN</span>
            </header>

            <section className="dr-authority-lock">
              <span className="dialog-symbol"><LockKey size={29} weight="light" /></span>
              <div><p className="eyebrow">Authorization boundary</p><h2>DR requires an incident commander</h2><p>A P3 file request, support escalation, weather alert, or failed backup check can recommend an assessment. None can declare disaster, lock production, or arm failover.</p></div>
              <dl><div><dt>Production writes</dt><dd>Normal</dd></div><div><dt>Recovery site</dt><dd>Standby</dd></div><div><dt>Failover plan</dt><dd>Disarmed</dd></div><div><dt>Required authority</dt><dd>Incident commander + P1 operator</dd></div></dl>
            </section>

            <section className="dr-gates">
              {["Confirm site-wide business impact", "Assign authorized incident commander", "Verify recovery point, RPO/RTO, and dependency plan", "Approve declaration separately from execution"].map((gate, index) => <article key={gate}><span>{index + 1}</span><div><strong>{gate}</strong><small>{index === 0 ? "Lost monitoring or one missing file does not qualify." : index === 3 ? "Two explicit decisions; neither is inferred." : "Required before failover can be armed."}</small></div></article>)}
            </section>

            {drState === "checking" && <div className="readiness-status"><CircleNotch className="spin" size={19} /> Running a read-only DR assessment. Production controls remain unchanged…</div>}
            {drState === "ready" && <div className="readiness-status success"><CheckCircle size={19} weight="fill" /> Read-only assessment complete. Production remains normal; no declaration or execution authority was created.</div>}
            <div className="dr-gate-actions"><button className="secondary-action" type="button" onClick={requestDrAssessment} disabled={drState === "checking"}>{drState === "checking" ? <CircleNotch className="spin" size={19} /> : <ArrowsClockwise size={19} />} Start separate read-only assessment</button><button className="primary-action" type="button" disabled={drState !== "ready"} onClick={() => setDrState("preview")}><ShieldChevron size={19} /> View post-authorization example</button></div>
          </> : <>
            <header className="recovery-case-header disaster-active">
              <div><p className="eyebrow">Reference view · hypothetical DR-2094</p><h2>Post-authorization DR example</h2><p>This read-only example shows a separate case after declaration and cutover approvals. Davis Law remains in normal operation; no tenant control changed.</p></div>
              <span className="incident-active"><span className="status-dot" /> No live state change</span>
            </header>

            <section className="dr-clock-grid">
              <article><span>Recovery point</span><strong>8:41 AM</strong><small>Verified application-consistent copy</small></article>
              <article><span>RPO</span><strong className="teal-copy">11 min / 15 min</strong><small>Inside objective</small></article>
              <article><span>RTO</span><strong className="teal-copy">28 min / 60 min</strong><small>Recovery reached objective</small></article>
              <article><span>Example state</span><strong>Recovery live</strong><small>Hypothetical · tenant remains normal</small></article>
            </section>

            <section className="dr-timeline">
              {[{ label: "Disaster declared", note: "Authorized incident commander · scope locked" }, { label: "Recovery point selected", note: "Identity, integrity, encryption key, and immutability verified" }, { label: "Dependencies started", note: "Network → identity → data → applications" }, { label: "Business access verified", note: "Authentication, document service, and external portal passed" }].map((step, index) => <article key={step.label}><span><CheckCircle size={20} weight="fill" /></span><div><strong>{step.label}</strong><small>{step.note}</small></div><span className="timeline-time">+{[0, 4, 13, 28][index]}m</span></article>)}
            </section>

            <section className="failback-panel">
              <div><p className="eyebrow">Next controlled phase</p><h2>Failback assessment</h2><p>The primary site returning does not trigger failback. Recursion first verifies data consistency, reverse protection, capacity, routing, and a retained rollback window.</p></div>
              {failbackState === "idle" ? <button className="secondary-action" type="button" onClick={assessFailback}><ArrowsClockwise size={19} /> Begin read-only assessment</button> : failbackState === "checking" ? <span className="assessment-state"><CircleNotch className="spin" size={18} /> Assessing</span> : <span className="assessment-state ready"><CheckCircle size={18} /> Plan ready for P1 review</span>}
            </section>
            <button className="exit-dr-preview" type="button" onClick={() => { setDrState("ready"); setFailbackState("idle"); }}><ArrowRight size={17} /> Exit DR reference view</button>
          </>)}
        </section>

        {mode === "file" ? <aside className="p1-panel file-assist-panel">
          <header>
            <span className="p1-symbol"><User size={26} weight="light" /></span>
            <p className="eyebrow">P3 · Document assistance</p>
            <h2>File Recovery Specialist</h2>
            <p>If the safe-copy workflow needs a person, hand off this file case only. The specialist receives no site, shutdown, failover, or DR authority.</p>
          </header>
          <dl className="p1-details">
            <div><dt>Case</dt><dd>REC-3041</dd></div>
            <div><dt>Environment</dt><dd className="teal-copy">Normal</dd></div>
            <div><dt>DR authority</dt><dd>None</dd></div>
            <div><dt>Production access</dt><dd>Safe copy only</dd></div>
          </dl>
          {fileAssistState === "available" && <button className="secondary-action full" type="button" onClick={() => setFileAssistState("requested")}><User size={19} /> Request recovery specialist</button>}
          {fileAssistState === "requested" && <div className="p1-request-box assigned"><CheckCircle size={20} weight="fill" /><span><strong>Recovery specialist requested</strong><small>Only the document, approved recovery sources, and verification evidence are attached. Production controls remain unchanged.</small></span><button className="quiet-button" type="button" onClick={() => setFileAssistState("available")}>End simulation</button></div>}
          <section className="file-authority-note">
            <LockKey size={18} />
            <p><strong>Hard case boundary</strong><span>A wider outage creates a new linked P1 case with new authority. This P3 case cannot be promoted into DR.</span></p>
          </section>
        </aside> : <aside className="p1-panel">
          <header>
            <span className="p1-symbol"><PhoneCall size={26} weight="light" /></span>
            <p className="eyebrow">Critical incident coverage</p>
            <h2>P1 On-Call Support</h2>
            <p>Live Remote Operations with one assigned incident commander, evidence attached, and customer-authorized access.</p>
          </header>
          <dl className="p1-details">
            <div><dt>Entitlement</dt><dd className="teal-copy">Eligible</dd></div>
            <div><dt>Case priority</dt><dd>P1 critical</dd></div>
            <div><dt>Remote access</dt><dd>Not granted</dd></div>
            <div><dt>Commercial terms</dt><dd>Shown before request</dd></div>
          </dl>
          {p1State === "eligible" && <button className="primary-action full" type="button" onClick={() => setP1State("terms")}><PhoneCall size={19} /> Request P1 operator</button>}
          {p1State === "terms" && <div className="p1-request-box"><LockKey size={20} /><span><strong>Authorization comes next</strong><small>In production, contracted response target, availability, rate, and access scope appear here. This prototype sends nothing and creates no charge.</small></span><button className="primary-action full" type="button" onClick={() => setP1State("assigned")}>Approve simulated request</button></div>}
          {p1State === "assigned" && <div className="p1-request-box assigned"><CheckCircle size={20} weight="fill" /><span><strong>P1 operator assigned</strong><small>Evidence packet attached · secure-session approval still required · customer-visible audit active</small></span><button className="quiet-button" type="button" onClick={() => setP1State("eligible")}>End simulation</button></div>}
          <section className="future-failover">
            <span className="planned-label">Planned capability</span>
            <h3>Future Failover Ops</h3>
            <p>Coordinated failover and failback with a P1 operator, customer declaration authority, and a verified recovery plan.</p>
            <button type="button" disabled><ShieldChevron size={17} /> Not executable in v1</button>
          </section>
        </aside>}
      </div>
    </section>
  );
}

export function App() {
  const internalPreview = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("access") === "internal";
  const [view, setView] = useState(() => {
    if (typeof window === "undefined") return "monitor";
    const params = new URLSearchParams(window.location.search);
    return params.get("access") === "internal" && params.get("surface") === "tech" ? "backend" : "monitor";
  });
  const [issue, setIssue] = useState("Outlook keeps asking me to sign in");
  const [scenario, setScenario] = useState(() => getScenario(issue));
  const [progress, setProgress] = useState(3);
  const [workflow, setWorkflow] = useState("ready");
  const [adminStage, setAdminStage] = useState(null);
  const [demoRuns, setDemoRuns] = useState(0);
  const [notice, setNotice] = useState("");
  const [backofficePopoverOpen, setBackofficePopoverOpen] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!backofficePopoverOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setBackofficePopoverOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [backofficePopoverOpen]);
  const schedule = (callback, ms) => { const timer = setTimeout(callback, ms); timers.current.push(timer); };

  const startDiagnosis = (event) => {
    event.preventDefault();
    if (!issue.trim()) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setScenario(getScenario(issue.trim()));
    setProgress(1);
    setWorkflow("diagnosing");
    setNotice("Recursion is checking the identity session.");
    schedule(() => { setProgress(2); setNotice("Identity verified. Comparing device policy."); }, 850);
    schedule(() => { setProgress(3); setNotice("Policy verified. Testing a reversible token refresh."); }, 1700);
    schedule(() => { setWorkflow("ready"); setNotice("Diagnosis complete. Models verified the proposed fix."); }, 2550);
  };

  const beginFix = () => { setAdminStage("barrier"); setNotice("The verified fix needs administrator authorization."); };
  const advanceAdmin = (next) => {
    if (next !== "resume") { setAdminStage(next); return; }
    setAdminStage(null);
    setWorkflow("fixing");
    setNotice("Authorized access verified. Applying the reversible fix.");
    schedule(() => {
      setWorkflow("resolved");
      setDemoRuns((count) => Math.min(count + 1, 3));
      setNotice(`Simulation complete — ${scenario.resolution}`);
    }, 1600);
  };

  const resetSimulation = () => {
    const nextIssue = issue.toLowerCase().includes("outlook") ? "The office printer is offline" : "Outlook keeps asking me to sign in";
    setIssue(nextIssue);
    setScenario(getScenario(nextIssue));
    setProgress(3);
    setWorkflow("ready");
    setNotice("Choose an example or describe a different issue to run another free simulation.");
  };

  const navItems = [
    { id: "monitor", label: "Client monitor", icon: CloudCheck },
    { id: "recovery", label: "Client recovery", icon: HardDrives },
    { id: "workspace", label: "End user", icon: ChatsCircle },
    { id: "signup", label: "Start trial", icon: RocketLaunch },
    { id: "history", label: "History", icon: ClockCounterClockwise },
    { id: "settings", label: "Settings", icon: GearSix },
  ];

  const openBackoffice = () => {
    setBackofficePopoverOpen(false);
    setView("backend");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("access", "internal");
      url.searchParams.set("surface", "tech");
      url.searchParams.set("desk", "customers");
      window.history.replaceState({}, "", url);
    }
  };

  const returnToCustomerSurfaces = () => {
    setView("monitor");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("surface", "monitor");
      url.searchParams.delete("desk");
      window.history.replaceState({}, "", url);
    }
  };

  if (view === "backend") return <BackendPanel onExit={returnToCustomerSurfaces} initialDeskView={typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("desk") || "customers" : "customers"} />;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><strong>RECURSION</strong><span>AI HELP DESK</span></div>
        <nav aria-label="Primary navigation">{navItems.map(({ id, label, icon: Icon }) => <button key={id} className={view === id ? "active" : ""} onClick={() => setView(id)}><Icon size={24} weight="light" /><span>{label}</span></button>)}</nav>
        <div className="sidebar-footer">
          <p><span className={`status-dot ${view === "backend" ? "attention" : ""}`} /> {view === "backend" ? "Platform healthy · attention 1" : "All systems normal"}</p>
          <div className="user-card"><span className="avatar">{view === "backend" ? "TN" : "JD"}</span><span><strong>{view === "backend" ? "Taylor Ng" : "Jordan Davis"}</strong><small>{view === "backend" ? "Support Engineer · JIT" : "jordan@davislaw.example.com"}</small></span></div>
          <time dateTime="2026-08-30T10:42:00-04:00">Aug 30, 2026&nbsp;&nbsp; 10:42 AM</time>
        </div>
      </aside>

      {view === "monitor" ? <CustomerMonitor /> : view === "recovery" ? <RecoveryPanel /> : view === "workspace" ? <>
        <section className="workspace">
          <header className="workspace-header"><div><h1>Recursion</h1><p>Autonomous troubleshooting agent</p></div><span className="live-status"><span className="status-dot" /> {workflow === "diagnosing" ? "Diagnosing" : workflow === "fixing" ? "Fixing" : "Active"}</span></header>
          <section className="simulation-strip" aria-label="Free simulation status">
            <span><Sparkle size={17} weight="fill" /><strong>Simulation mode</strong><small>No signup · no device access · run {Math.min(demoRuns + 1, 3)} of 3</small></span>
            <button onClick={() => setView("signup")}>Start 14-day trial <ArrowRight size={16} /></button>
          </section>
          <form className="issue-form" onSubmit={startDiagnosis}>
            <label htmlFor="issue">Describe the issue</label>
            <div className="input-wrap"><input id="issue" value={issue} onChange={(event) => setIssue(event.target.value)} aria-describedby="issue-hint" /><button type="submit" aria-label="Start diagnosis"><PaperPlaneTilt size={24} weight="light" /></button></div>
            <span id="issue-hint" className="sr-only">Describe an IT problem in plain language.</span>
          </form>
          <section className="trace" aria-live="polite">
            <h2>Diagnostic trace</h2>
            {scenario.steps.map((step, index) => {
              const stepNumber = index + 1;
              const isTesting = progress === stepNumber && workflow === "diagnosing";
              const isActive = progress === stepNumber && (workflow === "diagnosing" || workflow === "ready");
              const isDone = progress > stepNumber || (progress === 3 && (workflow === "fixing" || workflow === "resolved"));
              return <article key={step.id} className={`trace-step ${isActive ? "is-active" : ""}`}>
                <header><span>{stepNumber}</span><strong>{step.title}</strong>{isDone ? <CheckCircle className="done-icon" size={20} weight="regular" /> : <span className="active-marker" />}</header>
                <div className="trace-copy">{step.lines.map((line) => <p key={line}>&gt; {line}</p>)}<p className={isActive ? "active-result" : "result"}>Result: {isTesting ? "testing…" : step.result}</p></div>
              </article>;
            })}
          </section>
          <div className="workspace-actions">
            <button className="primary-action" onClick={workflow === "resolved" ? resetSimulation : beginFix} disabled={workflow === "diagnosing" || workflow === "fixing"}>{workflow === "fixing" ? <ArrowsClockwise className="spin" size={20} /> : workflow === "resolved" ? <Sparkle size={21} /> : <Check size={21} />}{workflow === "resolved" ? "Try another issue" : workflow === "fixing" ? "Applying verified fix" : "Run verified fix"}</button>
            <button className="secondary-action" onClick={workflow === "resolved" ? () => setView("signup") : () => setNotice("A human support handoff is ready with the diagnostic evidence attached.")}>{workflow === "resolved" ? <RocketLaunch size={21} /> : <User size={21} />}{workflow === "resolved" ? "Start free trial" : "Talk to a person"}</button>
          </div>
          <p className="safety-line"><LockKey size={15} /> Fixes require confirmation and never collect passwords in chat.</p>
          {notice && <div className={`notice ${workflow === "resolved" ? "success" : ""}`} role="status">{workflow === "resolved" && <CheckCircle size={18} weight="fill" />}{notice}</div>}
        </section>

        <aside className="models-panel">
          <header><h2>Models</h2><p>Specialist models verifying independently</p></header>
          <div className="model-list">{models.map((model) => <ModelRow key={model.name} model={model} />)}</div>
          <section className="consensus">
            <div className="consensus-title"><span><strong>Consensus</strong><small>All models agree</small></span><strong>85%</strong></div>
            <div className="score-track"><span style={{ width: "85%" }} /></div>
            <h3><CheckCircle size={30} weight="light" /> {scenario.verdict}</h3>
            <div className="rationale"><strong>Rationale</strong><p>{scenario.rationale}</p></div>
            <small className="verified-time">Verified at 10:42 AM · Aug 30, 2026</small>
          </section>
        </aside>
      </> : view === "signup" ? <SignupPage onBack={() => setView("workspace")} /> : <section className="alternate-view">
        <button className="back-link" onClick={() => setView("workspace")}><ArrowRight size={18} /> Back to workspace</button>
        {view === "history" ? <><p className="eyebrow">Case archive</p><h1>Resolution history</h1><p>Verified fixes and their complete audit trails.</p><div className="history-list"><article><span><strong>Outlook sign-in loop</strong><small>Resolved today · 10:44 AM</small></span><span className="resolved-label">Resolved</span></article><article><span><strong>Printer unavailable</strong><small>Resolved Aug 28 · 2:17 PM</small></span><span className="resolved-label">Resolved</span></article></div></> : <><p className="eyebrow">Workspace controls</p><h1>Settings</h1><p>Safe defaults for autonomous fixes.</p><div className="settings-list"><label><span><strong>Require confirmation</strong><small>Ask before every change</small></span><input type="checkbox" defaultChecked /></label><label><span><strong>Human escalation</strong><small>Escalate when confidence is below 80%</small></span><input type="checkbox" defaultChecked /></label><label><span><strong>Audit trail</strong><small>Record every diagnostic and action</small></span><input type="checkbox" defaultChecked disabled /></label></div></>}
      </section>}
      {adminStage && <AdminDialog stage={adminStage} onClose={() => setAdminStage(null)} onAdvance={advanceAdmin} />}
      {internalPreview && <div className="backoffice-entry">
        {backofficePopoverOpen && <section className="backoffice-popover" role="dialog" aria-modal="false" aria-labelledby="backoffice-popover-title">
          <button className="backoffice-popover-close" type="button" onClick={() => setBackofficePopoverOpen(false)} aria-label="Close IT BackOffice access details"><X size={17} /></button>
          <p className="eyebrow">Recursion internal · separate control plane</p>
          <h2 id="backoffice-popover-title">Open IT BackOffice?</h2>
          <p>This opens the simulated technician operations desk. Anyone with this prototype can inspect its fictitious fleet data and demo controls.</p>
          <div className="backoffice-access-facts" aria-label="Internal access requirements">
            <span><LockKey size={15} /> Recursion staff SSO</span>
            <span><ShieldCheck size={15} /> Support Engineer role</span>
            <span><ClockCounterClockwise size={15} /> Time-bound JIT session</span>
          </div>
          <p className="backoffice-preview-warning">Internal prototype preview only. The URL flag demonstrates product separation; production authorization must be enforced server-side.</p>
          <div className="backoffice-popover-actions">
            <button className="backoffice-enter" type="button" onClick={openBackoffice}><Wrench size={17} /> Enter IT BackOffice <ArrowRight size={16} /></button>
            <button className="backoffice-stay" type="button" onClick={() => setBackofficePopoverOpen(false)}>Stay in customer view</button>
          </div>
        </section>}
        <button className="backoffice-launcher" type="button" aria-haspopup="dialog" aria-expanded={backofficePopoverOpen} onClick={() => setBackofficePopoverOpen((open) => !open)}><Wrench size={17} /> IT BackOffice</button>
      </div>}
    </main>
  );
}
