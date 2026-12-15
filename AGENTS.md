# Repository guidance

## Scope

Recursion is a pre-alpha React simulation. Keep demonstration customers, identities, assets, incidents, results, and metrics fictitious. Clearly distinguish simulated approvals and actions from live operations. Do not introduce real credentials, customer information, private planning documents, or production integrations as incidental implementation work.

Form and chat input belongs in page state. The query parameters `access=internal&surface=tech` select a technician preview; they are not authentication or authorization. Any future live backend or persistent data flow needs an explicit design and owner-approved scope.

## Implementation map

- `src/App.jsx` contains screens, fixtures, navigation, and local interaction state.
- `src/styles.css` owns the shared visual system and responsive layout.
- `src/main.jsx` is the React entry point.
- `worker/index.js` serves static assets with a page-route fallback.
- `scripts/prepare-sites-build.mjs` and `.openai/hosting.json` define the portable hosting package.
- `tests/sites-worker.test.mjs` checks worker behavior and required build output.

Preserve the established interface, accessible controls, and separation between customer and technician demonstrations. Keep source edits focused; inspect existing behavior before changing it. Preserve the Apache License, Version 2.0 and package publication restrictions unless the owner explicitly requests a change.

## Verification

For implementation or dependency changes, run `npm run build` followed by `npm run test:sites`. Update the worker tests when the hosting behavior changes. Review relevant UI paths and keyboard behavior for interface changes, and accurately report any checks that could not be performed.

Do not commit `node_modules`, `dist`, environment files, credentials, logs, or local review artifacts. Keep dependency manifests and lockfiles consistent. The build should produce `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
