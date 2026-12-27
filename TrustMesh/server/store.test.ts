import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { agents, approveTask, checkCompatibility, createTask, discover, getExport, getSources, getTrustRecords, retryTask } from './store';

test('discovers agents from task language and explains matches', () => { const matches = discover('research and verify renewable energy claims'); assert.equal(matches[0].agent.id, 'tm_research_01'); assert.ok(matches[0].reasons.length > 0); });
test('checks compatibility using endpoint state and formats', () => { const result = checkCompatibility([agents[0].id, agents[1].id]); assert.equal(result.compatible, true); assert.ok(result.score > 0); });
test('creates an approval-gated task with evidence and dynamic workflow', () => { const task = createTask('Research renewable energy and verify key claims.'); assert.equal(task.status, 'planned'); assert.ok(task.workflow.length >= 2); assert.equal(getSources(task.id).length, 3); const approved = approveTask(task.id); assert.equal(approved?.status, 'running'); });
test('trust records use actual completed and failed task counts', () => { const records = getTrustRecords(); assert.equal(records.length, agents.length); assert.ok(records.every((record) => record.score >= 0 && record.score <= 100)); });
test('exports a task as structured JSON data', () => { const task = createTask('Prepare a summary'); const exported = getExport(task.id); assert.equal(exported?.input, 'Prepare a summary'); });
test('writes a restart-safe snapshot for the demo environment', () => { const task = createTask('Persist this task'); assert.equal(fs.existsSync('server/data/trustmesh.json'), true); assert.ok(fs.readFileSync('server/data/trustmesh.json', 'utf8').includes(task.id)); });
test('allows controlled retry after a failed demo run', async () => { const task = createTask('simulate failure in research'); approveTask(task.id); await new Promise((resolve) => setTimeout(resolve, 1900)); assert.equal(task.status, 'failed'); const retry = retryTask(task.id); assert.equal(retry?.status, 'running'); });
