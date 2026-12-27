# TrustMesh Architecture

## Simple architecture
The app has two parts. The React client renders the dashboard and calls JSON APIs. The Express server owns the registry, task lifecycle and activity log. A small in-memory store is seeded with four clearly labelled local demo agents; its interface is intentionally simple so a managed SQL adapter can be added later.

A task is created by the client, the server returns a planned workflow, and the user approves it. Approval starts a backend-owned demo orchestration that advances one agent at a time, recording messages and results. The client polls the task endpoint and renders the actual recorded events. This is not browser execution: the UI labels the execution surface as a monitor for a backend orchestration.

## Project structure
- `server/index.ts`: Express server and API routes.
- `server/store.ts`: seed data and task state transitions.
- `src/App.tsx`: route shell and page composition.
- `src/components/`: small reusable UI pieces.
- `src/lib/api.ts`: typed API calls.
- `src/types.ts`: shared client types.
- `src/styles.css`: visual system.

## Design direction
Three possible styles were considered:
1. **Signal Ledger** — an operations console with navy surfaces, paper-white content and restrained electric-blue signals (probability 0.04).
2. **Terminal Bloom** — dark green terminal tones with neon status marks (probability 0.03).
3. **Soft Orbit** — pale lavender cards and friendly rounded geometry (probability 0.02).

Chosen style: **Signal Ledger**.

### Design movement
Editorial developer tooling: calm documentation layouts combined with a precise network operations console.

### Core principles
1. Evidence before ornament.
2. Clear status language over mysterious motion.
3. Dense information in readable layers.
4. Every action should expose its consequence.

### Color philosophy
Deep ink/navy frames the system boundary. Warm white content areas make technical data readable. Signal blue marks active network state; violet is reserved for orchestration and trust; amber indicates attention without implying failure.

### Layout paradigm
A persistent left rail anchors the product identity while the main canvas uses an asymmetric split: narrative context on the left, operational cards and event streams on the right. Important workflows widen into a two-column monitor rather than a centered marketing grid.

### Signature elements
- A small mesh-mark wordmark made from connected dots and lines.
- Hairline rules and status chips that read like a network ledger.
- Event rows with a timeline spine and explicit transport labels.

### Interaction philosophy
Actions preview their effect before running. Approvals are visible. Status changes are direct and accessible, with minimal animation only for active work.

### Animation
Use short opacity/translate transitions for panels. Active task states may pulse once on entry, but no decorative continuous motion is used.

### Typography system
Use Inter/system sans for UI text and a compact monospace stack for IDs, endpoints, timestamps and event transport labels. Headlines are tight and editorial; body text stays at readable line length.

### Brand essence
The open trust layer for builders whose agents need to work together. Personality: precise, open, grounded.

### Brand voice
Headlines state the job: “Make agent work inspectable.” CTAs name the commitment: “Approve workflow”.

### Wordmark & logo
A two-by-two mesh of linked points followed by the TrustMesh wordmark; the mark doubles as a status indicator in the rail.

### Signature brand color
`#4D7CFE`, called Mesh Blue.
