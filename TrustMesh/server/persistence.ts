import fs from 'node:fs';
import path from 'node:path';
import type { ActivityEvent, Agent, Task } from '../src/types';

type Snapshot = { agents: Agent[]; tasks: Task[]; activity: ActivityEvent[] };
const dataDir = path.join(process.cwd(), 'server', 'data');
const dataFile = path.join(dataDir, 'trustmesh.json');

export function loadSnapshot(): Snapshot | undefined {
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf8')) as Snapshot;
  } catch {
    return undefined;
  }
}

export function saveSnapshot(snapshot: Snapshot) {
  fs.mkdirSync(dataDir, { recursive: true });
  const temporaryFile = `${dataFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(snapshot, null, 2));
  fs.renameSync(temporaryFile, dataFile);
}
