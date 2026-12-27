import type { ActivityEvent, Agent, CompatibilityResult, DiscoveryResult, Task } from '../types';
async function request<T>(url: string, options?: RequestInit): Promise<T> { const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options }); if (!response.ok) throw new Error((await response.json()).error ?? 'Request failed'); return response.json(); }
export const getAgents = (query = '') => request<{ agents: Agent[] }>(`/api/agents?q=${encodeURIComponent(query)}`);
export const getActivity = () => request<{ events: ActivityEvent[] }>('/api/activity');
export const discoverAgents = (input: string) => request<{ matches: DiscoveryResult[] }>(`/api/discover?input=${encodeURIComponent(input)}`);
export const checkCompatibility = (ids: string[]) => request<{ compatibility: CompatibilityResult }>('/api/compatibility', { method: 'POST', body: JSON.stringify({ agentIds: ids }) });
export const createTask = (input: string) => request<{ task: Task }>('/api/tasks', { method: 'POST', body: JSON.stringify({ input }) });
export const approveTask = (id: string) => request<{ task: Task }>(`/api/tasks/${id}/approve`, { method: 'POST' });
export const cancelTask = (id: string) => request<{ task: Task }>(`/api/tasks/${id}/cancel`, { method: 'POST' });
export const retryTask = (id: string) => request<{ task: Task }>(`/api/tasks/${id}/retry`, { method: 'POST' });
export const getTask = (id: string) => request<{ task: Task }>(`/api/tasks/${id}`);
export const getReplay = (id: string) => request(`/api/tasks/${id}/replay`);
export const getSources = (id: string) => request(`/api/tasks/${id}/sources`);
export const getComparison = () => request('/api/agents/comparison');
export const getVersions = (id: string) => request(`/api/agents/${id}/versions`);
export const runSandbox = (agentId: string, input: string) => request('/api/sandbox/run', { method: 'POST', body: JSON.stringify({ agentId, input }) });
export const exportTaskJson = (id: string) => window.open(`/api/tasks/${id}/export/json`, '_blank');
export const exportTaskPdf = (id: string) => window.open(`/api/tasks/${id}/export/pdf`, '_blank');
