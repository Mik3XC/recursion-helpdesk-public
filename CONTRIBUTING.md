# Contributing to Recursion Helpdesk

This guide is for contributors authorized by the project owner. Recursion is a pre-alpha interaction prototype; changes should improve the clarity and behavior of the demonstration while preserving its simulation boundaries.

## Working agreement

- Keep each change focused and describe the user-visible result.
- Use fictitious customers, identities, assets, incident records, and measurements.
- Keep form and chat input in page state unless the owner explicitly approves a different data flow.
- Label simulated approvals, diagnostics, repairs, recovery, sessions, and billing clearly.
- Treat `?access=internal&surface=tech` as a preview route. It is not an authorization mechanism.
- Keep credentials, customer records, private operating plans, and generated local artifacts out of source control.
- Preserve keyboard access, visible focus, readable contrast, and usable narrow layouts.

Connecting real tenants, introducing persistent storage, or adding live operational capabilities requires a separate design and review with the owner. Existing UI approval states do not supply backend authorization.

## Setup and validation

Use a supported Node.js LTS release compatible with the lockfile and npm.

```bash
npm ci
npm run dev
```

After implementation changes, run:

```bash
npm run build
npm run test:sites
```

The tests include checks for build output, so build first. For UI changes, review the affected paths at desktop and narrow widths, including keyboard operation and the technician preview when relevant. State what you checked and any remaining limitation in the change description.

Keep the hosting contract intact: `worker/index.js`, `.openai/hosting.json`, the build preparation script, and the worker tests must agree on the packaged output. Commit dependency changes with the corresponding lockfile update.

## Reporting sensitive findings

Report suspected credentials or private information directly to the owner through an already authorized private channel. Keep sensitive values out of issues, comments, screenshots, and public patches.

## Permissions

This repository is proprietary. Contribution and redistribution permission comes from the owner and the terms in [LICENSE](LICENSE); repository access alone does not grant an open-source license.
