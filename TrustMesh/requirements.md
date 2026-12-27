# TrustMesh Extended MVP Requirements

TrustMesh is a hackathon demonstration of an open agent network. The existing MVP remains intact: registry, marketplace, task playground, approval gate, four local demo agents, backend orchestration, activity logs, trust passport, security center and API documentation.

## Fully working in this MVP

Dynamic agent selection ranks registered agents from task language, capabilities, endpoint status and verification. The compatibility checker validates selected endpoint state, JSON format support and protocol agreement. Tasks support controlled retries, cancellation, clear failure events and a bounded retry budget. Trust records are calculated from recorded completed and failed task counts plus verification records. Research tasks expose supporting source evidence with publisher, URL, claim coverage and confidence. Agent performance comparison reports recorded success rate, task counts, trust score and estimated latency. The visual workflow builder shows the selected chain without executing it. Negotiation records preserve disagreement positions, evidence IDs, conclusion and uncertainty. Replay exposes the complete event history. Agent version history is shown per registered agent. JSON and minimal generated PDF report exports are available. Usage and estimated cost are recorded from task input/output/event counts. The developer sandbox validates input and uses a restricted demo handler that does not execute agent code.

## Partially working

The workflow builder is a local visual preview and does not persist arbitrary graph edits yet. The four agents are local demo services, not independent external endpoints. PDF output is a small generated report, not a full styled document. Cost is an estimate, not provider billing. The store is a restart-safe file-backed demo store for the hackathon rather than PostgreSQL. Live status updates use polling rather than WebSockets.

## Not implemented and honestly labelled

Real external HTTPS agent execution, user authentication, cryptographic identity/signatures, production rate limiting, managed database persistence, true process/container isolation for arbitrary untrusted agent code, and a packaged JavaScript SDK are not implemented. No UI or API response claims these are complete.

## Safety rules

Task input is length-limited and JSON body size is capped. Selection checks endpoint status and formats. Human approval is required before orchestration. Retries are bounded. Sandbox inputs never become executable code. API keys and private data are not accepted by the browser or demo handler.
