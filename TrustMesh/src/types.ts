export type AgentStatus = 'online' | 'degraded' | 'offline';
export type TaskStatus = 'planned' | 'running' | 'completed' | 'failed' | 'cancelled';

export type SourceEvidence = { id: string; title: string; url: string; publisher: string; supports: string; checkedBy: string; confidence: number };
export type AgentVersion = { version: string; releasedAt: string; changes: string; status: 'active' | 'retired' };
export type Agent = { id: string; name: string; shortName: string; description: string; developer: string; endpoint: string; capabilities: string[]; formats: string[]; protocol: string; verified: boolean; status: AgentStatus; trustScore: number; tasksCompleted: number; tasksFailed: number; isDemo: boolean; versions: AgentVersion[] };
export type ActivityEvent = { id: string; taskId?: string; time: string; type: 'system' | 'message' | 'result' | 'warning'; from: string; to: string; text: string; transport: 'internal-demo' | 'https' };
export type Negotiation = { claim: string; positions: { agent: string; position: string; evidenceIds: string[] }[]; conclusion: string; uncertainty: string };
export type Usage = { inputTokens: number; outputTokens: number; events: number; estimatedCostUsd: number };
export type Task = { id: string; title: string; input: string; status: TaskStatus; createdAt: string; updatedAt: string; workflow: string[]; currentStep: number; events: ActivityEvent[]; result?: string; limitation?: string; sources: SourceEvidence[]; negotiations: Negotiation[]; retryCount: number; maxRetries: number; usage: Usage; failure?: string };
export type CompatibilityResult = { compatible: boolean; score: number; reasons: string[]; warnings: string[] };
export type DiscoveryResult = { agent: Agent; score: number; reasons: string[]; compatible: boolean };
