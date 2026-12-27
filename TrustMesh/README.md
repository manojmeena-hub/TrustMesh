# TrustMesh

TrustMesh is an open agent-network MVP for the Open Agentic Web Challenge. It demonstrates discovery, approval-gated orchestration, evidence, trust and safe developer testing with four clearly labelled local demo agents.

## Run locally

```bash
npm install
npm run dev
```

The server listens on port 3000. `npm run check`, `npm test` and `npm run build` are the validation commands.

## Hackathon demonstration

1. Open **Task Playground**.
2. Enter: `Research renewable energy, verify key claims and prepare a short report.`
3. Click **Discover agents**, review the selected chain and approve it.
4. Open **Hackathon Lab** to inspect compatibility, performance, evidence, negotiation, replay, agent versions, report exports and the restricted developer sandbox.

The task runner is backend-owned and uses local demo services. The UI and API never represent those services as independent external agents.

## Extended MVP API

- `GET /api/discover?input=...` ranks agents by capability and health.
- `POST /api/compatibility` checks endpoint state, formats and protocol compatibility.
- `POST /api/tasks` creates an approval-gated task with a dynamic workflow.
- `POST /api/tasks/:id/approve`, `/cancel` and `/retry` manage execution.
- `GET /api/tasks/:id/replay` returns the full event history.
- `GET /api/tasks/:id/sources` returns supporting evidence.
- `GET /api/tasks/:id/export/json` and `/export/pdf` download reports.
- `GET /api/agents/comparison` returns recorded performance data.
- `GET /api/agents/:id/versions` returns version history.
- `POST /api/sandbox/run` runs a validated, restricted demo payload.

## Security boundaries

The MVP trims and length-limits task input, checks agent status and formats before selection, requires human approval before execution, caps retries, applies a JSON body limit, uses a restricted sandbox handler and does not accept code execution or private credentials. Rate limiting, authentication, cryptographic signatures, external HTTPS calls and durable database persistence are not implemented; the UI labels those as next-phase work.

## Feature status

Fully working in this MVP: dynamic selection, compatibility checks, controlled retry and cancellation, task history replay, evidence viewer, evidence-based trust calculation from recorded counts, performance comparison, workflow preview builder, negotiation record, version history, JSON/PDF export endpoints, usage/cost estimate and restricted sandbox handler.

Partially working: the visual workflow builder is a preview-only local editor, the PDF is a minimal generated report, usage cost is an estimate rather than provider billing, and persistence is a restart-safe file-backed demo store rather than PostgreSQL.

Not implemented: real external agent execution, authentication, WebSockets, cryptographic identity, production rate limiting, untrusted code isolation, and managed database persistence.
