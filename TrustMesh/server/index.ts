import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { agents, approveTask, cancelTask, checkCompatibility, createSandboxRun, createTask, discover, getActivity, getAgentComparison, getExport, getSources, getTask, getTaskReplay, getTasks, getTrustRecords, getVersions, retryTask } from './store';

const app = express();
const port = Number(process.env.PORT ?? 3000);
const root = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'trustmesh-api', persistence: 'file-backed-demo-store', externalAgents: false }));
app.get('/api/agents', (req, res) => { const query = String(req.query.q ?? '').toLowerCase(); const result = agents.filter((agent) => !query || `${agent.name} ${agent.description} ${agent.developer} ${agent.capabilities.join(' ')}`.toLowerCase().includes(query)); res.json({ agents: result }); });
app.get('/api/agents/comparison', (_req, res) => res.json({ comparison: getAgentComparison() }));
app.get('/api/agents/:id/versions', (req, res) => res.json({ versions: getVersions(req.params.id) }));
app.get('/api/discover', (req, res) => { const input = String(req.query.input ?? '').trim(); if (!input) return res.status(400).json({ error: 'A task description is required.' }); return res.json({ matches: discover(input) }); });
app.post('/api/compatibility', (req, res) => { const ids = Array.isArray(req.body?.agentIds) ? req.body.agentIds.filter((id: unknown) => typeof id === 'string') : []; return res.json({ compatibility: checkCompatibility(ids) }); });
app.get('/api/trust', (_req, res) => res.json({ records: getTrustRecords() }));
app.get('/api/activity', (_req, res) => res.json({ events: getActivity() }));
app.get('/api/tasks', (_req, res) => res.json({ tasks: getTasks() }));
app.get('/api/tasks/:id', (req, res) => { const task = getTask(req.params.id); if (!task) return res.status(404).json({ error: 'Task not found' }); return res.json({ task }); });
app.get('/api/tasks/:id/replay', (req, res) => { const replay = getTaskReplay(req.params.id); if (!replay) return res.status(404).json({ error: 'Task not found' }); return res.json({ replay }); });
app.get('/api/tasks/:id/sources', (req, res) => res.json({ sources: getSources(req.params.id) }));
app.post('/api/tasks', (req, res) => { const input = String(req.body?.input ?? '').trim(); if (!input || input.length > 1000) return res.status(400).json({ error: 'Task input is required and must be under 1000 characters.' }); return res.status(201).json({ task: createTask(input) }); });
app.post('/api/tasks/:id/approve', (req, res) => { const task = approveTask(req.params.id); if (!task) return res.status(404).json({ error: 'Task not found or already running' }); return res.json({ task }); });
app.post('/api/tasks/:id/cancel', (req, res) => { const task = cancelTask(req.params.id); if (!task) return res.status(409).json({ error: 'Task cannot be cancelled in its current state.' }); return res.json({ task }); });
app.post('/api/tasks/:id/retry', (req, res) => { const task = retryTask(req.params.id); if (!task) return res.status(409).json({ error: 'Task is not failed or has exhausted its retry budget.' }); return res.json({ task }); });
app.get('/api/tasks/:id/export/json', (req, res) => { const data = getExport(req.params.id); if (!data) return res.status(404).json({ error: 'Task not found' }); res.setHeader('Content-Disposition', `attachment; filename="trustmesh-${req.params.id}.json"`); return res.json(data); });
app.get('/api/tasks/:id/export/pdf', (req, res) => { const data = getExport(req.params.id); if (!data) return res.status(404).send('Task not found'); const text = `${data.title}\\n\\nInput: ${data.input}\\nStatus: ${data.status}\\n\\nResult: ${data.result ?? 'Not completed'}\\n\\nSources:\\n${data.sources.map((source) => `- ${source.title} (${source.url})`).join('\\n')}`; const safe = text.replace(/[()\\\\]/g, (match) => `\\${match}`).replace(/\\n/g, '\\n'); const stream = `BT /F1 11 Tf 50 760 Td (${safe}) Tj ET`; const objects = [`<< /Type /Catalog /Pages 2 0 R >>`, `<< /Type /Pages /Kids [3 0 R] /Count 1 >>`, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`, `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`, `<< /Length ${stream.length} >>\\nstream\\n${stream}\\nendstream`]; let pdf = '%PDF-1.4\\n'; const offsets: number[] = [0]; objects.forEach((object, index) => { offsets[index + 1] = pdf.length; pdf += `${index + 1} 0 obj\\n${object}\\nendobj\\n`; }); const start = pdf.length; pdf += `xref\\n0 ${objects.length + 1}\\n0000000000 65535 f \\n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \\n`).join('')}trailer\\n<< /Size ${objects.length + 1} /Root 1 0 R >>\\nstartxref\\n${start}\\n%%EOF`; res.setHeader('Content-Type', 'application/pdf'); res.setHeader('Content-Disposition', `attachment; filename="trustmesh-${req.params.id}.pdf"`); return res.send(pdf); });
app.post('/api/sandbox/run', (req, res) => { try { const agentId = String(req.body?.agentId ?? ''); const input = String(req.body?.input ?? ''); const result = createSandboxRun(agentId, input); if (!result) return res.status(404).json({ error: 'Agent not found' }); return res.json({ run: result }); } catch (error) { return res.status(400).json({ error: error instanceof Error ? error.message : 'Sandbox request failed' }); } });

app.use(express.static(path.join(root, '../dist')));
app.use((_req, res) => res.sendFile(path.join(root, '../dist/index.html')));
app.listen(port, '0.0.0.0', () => console.log(`TrustMesh listening on ${port}`));
