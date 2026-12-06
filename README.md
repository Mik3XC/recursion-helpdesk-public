# Recursion Helpdesk

Recursion is a pre-alpha React prototype of an IT help desk. It explores how an end user, a customer administrator, and a support engineer can follow the same incident while seeing different information and approval steps.

**This edition is an interactive simulation.** All demonstration customers, assets, incidents, metrics, and operational results are fictitious. Approvals, repairs, remote sessions, recovery actions, sign-in, and billing flows illustrate proposed behavior; they do not perform live operations.

## Explore the prototype

| Surface | Demonstrates |
|---|---|
| End User Workspace | Issue intake, diagnostic progress, simulated resolution, and support handoff |
| Customer Monitor | Example fleet health, maintenance checks, and intervention records |
| Recovery & Continuity | File-recovery and incident-planning flows with separate approval steps |
| IT BackOffice | Technician customer tree, RMM view, catalog-driven Salt view, case queue, incident timeline, and signal triage |

The application contains no live control backend, tenant authentication service, or vendor integrations. The hosting worker and Railway server serve static application assets and handle page-route fallback.

## Run locally

Use a supported Node.js LTS release at version 22.12 or newer, with npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To review the technician experience, append:

```text
/?access=internal&surface=tech
```

For example, if Vite uses its default port, open `http://localhost:5173/?access=internal&surface=tech`.

**The preview flag is navigation, not authentication.** Anyone who can load this prototype can use it to open the technician demonstration. It provides no access control and must never protect real customer information or operational capabilities.

## Demo data and input

Form and chat inputs stay in the page's React state. The application does not submit them to an application API or persist them in browser storage; reloading resets the interaction. Navigation choices may appear in the page URL. Use invented examples and keep real credentials, customer information, and production incident details out of the prototype.

No API keys or environment credentials are required to run the demo.

## Build and verify

```bash
npm run build
npm run test:sites
npm run test:railway
npm audit
```

Run the build before the tests: the packaging check verifies the generated files. The build produces:

- `dist/client/index.html` and bundled frontend assets
- `dist/server/index.js`
- `dist/.openai/hosting.json`

The hosting manifest has no project association (`project_id` is `null`). Assign your own hosting project before deploying; this checkout is not linked to an existing deployment.

`npm run test:sites` checks static-asset handling, page-route fallback, non-page requests, and packaging output. These checks do not establish production authentication, tenant isolation, or live integration readiness.

To inspect the built frontend locally:

```bash
npm run preview
```

## Railway frontend deployment

Railway uses the root `Dockerfile` to build the Vite frontend and run a dependency-free Node.js static server with `/healthz`. The root `.dockerignore` starts with a deny-all rule and allowlists only the frontend build inputs and `railway/server.mjs`.

That boundary is intentional: `infra/`, `catalog/`, PowerShell, SLS files, tests, private configuration, and Git history do not enter Railway's Docker build context or runtime image. They remain reviewable source in GitHub only.

```bash
docker build -t recursion-helpdesk-frontend .
docker run --rm -p 3000:3000 recursion-helpdesk-frontend
```

Open `http://localhost:3000` or check `http://localhost:3000/healthz`.

## Salt laboratory source

The repository retains a sanitized, disconnected automation lab under `infra/salt` and its allowlisted intent catalog under `catalog/salt`. It includes PowerShell 7.1 observers and Salt SLS states for four read-only Windows readiness checks. This source is not connected to the simulation, contains no credentials or tenant data, and is excluded from Railway.

See [`infra/salt/README.md`](infra/salt/README.md) for the trust boundary, signed request envelope, file-root mapping, and deliberate limits.

## Source layout

| Path | Purpose |
|---|---|
| `src/App.jsx` | Demo screens, fixtures, navigation, and interaction state |
| `src/styles.css` | Shared visual system and responsive layouts |
| `src/main.jsx` | React entry point |
| `worker/index.js` | Static hosting worker |
| `scripts/prepare-sites-build.mjs` | Portable hosting package preparation |
| `tests/sites-worker.test.mjs` | Worker and packaging checks |
| `.openai/hosting.json` | Hosting manifest |
| `railway/server.mjs` | Frontend-only Node.js production server |
| `infra/salt` | Disconnected Salt/SLS/PowerShell laboratory source |
| `catalog/salt` | Static, read-only intent allowlist |

## Edition and permissions

This sanitized edition contains the reviewable UI prototype and its build support. Private planning documents and development history are not included. “Shareable edition” describes its contents; repository visibility is managed separately by the owner.

The project remains proprietary and is not offered under an open-source license. See [LICENSE](LICENSE) for the applicable permissions. Third-party dependencies retain their own licenses. Invited contributors should read [CONTRIBUTING.md](CONTRIBUTING.md).
