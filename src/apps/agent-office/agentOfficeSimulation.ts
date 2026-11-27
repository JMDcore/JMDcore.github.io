export type AgentId = 'chatgpt' | 'codex' | 'claude' | 'deepseek' | 'gemini' | 'perplexity' | 'copilot';

export type HiveAgentStatus = 'idle' | 'running' | 'awaiting_approval';

export interface HiveAgentProfile {
  id: AgentId;
  name: string;
  specialty: string;
  room: string;
  role: 'chief' | 'staff' | 'bot';
  model: {
    id: string;
    name: string;
    short: string;
    provider: string;
  };
  appearance: {
    outfit: 'shirt' | 'office' | 'technician' | 'lab-coat' | 'casual' | 'hoodie';
    shirt: string;
    pants: string;
    glasses?: boolean;
  };
}

export interface HiveAgentSnapshot extends HiveAgentProfile {
  status: HiveAgentStatus;
  task?: string;
}

export interface HiveLayout {
  islands: Array<{ id: string; name: string; x: number; z: number; w: number; d: number; round?: boolean; glass?: boolean; color?: string }>;
  zones: Array<{ id: string; island: string; name?: string; type: 'desks' | 'cafe' | 'meeting' | 'podium' | 'ceo' | 'servers' | 'alert'; x: number; z: number; cols?: number; rows?: number; color?: string }>;
  bridges: Array<{ from: string; to: string }>;
}

export const AGENT_PROFILES: readonly HiveAgentProfile[] = [
  {
    id: 'chatgpt', name: 'ChatGPT', specialty: 'Orquestación', room: 'orchestration', role: 'chief',
    model: { id: 'gpt', name: 'ChatGPT', short: 'GPT', provider: 'openai' },
    appearance: { outfit: 'office', shirt: '#2f9f78', pants: '#172827', glasses: true },
  },
  {
    id: 'codex', name: 'Codex', specialty: 'Desarrollo', room: 'engineering', role: 'staff',
    model: { id: 'codex', name: 'Codex', short: 'CX', provider: 'openai' },
    appearance: { outfit: 'hoodie', shirt: '#8ce6c1', pants: '#142523' },
  },
  {
    id: 'claude', name: 'Claude Code', specialty: 'Arquitectura', room: 'architecture', role: 'staff',
    model: { id: 'claude-code', name: 'Claude Code', short: 'CC', provider: 'anthropic' },
    appearance: { outfit: 'office', shirt: '#d88761', pants: '#37241f', glasses: true },
  },
  {
    id: 'deepseek', name: 'DeepSeek', specialty: 'Análisis', room: 'research', role: 'staff',
    model: { id: 'deepseek', name: 'DeepSeek', short: 'DS', provider: 'deepseek' },
    appearance: { outfit: 'lab-coat', shirt: '#708ce8', pants: '#17213a' },
  },
  {
    id: 'gemini', name: 'Gemini', specialty: 'Multimodal', room: 'multimodal', role: 'staff',
    model: { id: 'gemini', name: 'Gemini', short: 'GM', provider: 'google' },
    appearance: { outfit: 'casual', shirt: '#5ba8ed', pants: '#182d42' },
  },
  {
    id: 'perplexity', name: 'Perplexity', specialty: 'Investigación', room: 'research', role: 'staff',
    model: { id: 'perplexity', name: 'Perplexity', short: 'PX', provider: 'other' },
    appearance: { outfit: 'shirt', shirt: '#4ec9bd', pants: '#173331', glasses: true },
  },
  {
    id: 'copilot', name: 'GitHub Copilot', specialty: 'Integración', room: 'engineering', role: 'bot',
    model: { id: 'github-copilot', name: 'GitHub Copilot', short: 'GH', provider: 'other' },
    appearance: { outfit: 'technician', shirt: '#a984dc', pants: '#2d213d' },
  },
] as const;

export const AGENT_HIVE_LAYOUT: HiveLayout = {
  islands: [
    { id: 'studio', name: 'JMDCORE STUDIO', x: 0, z: 0, w: 22, d: 16, color: '#122b29' },
    { id: 'lab', name: 'AI LAB', x: -18, z: -2, w: 11, d: 11, round: true, color: '#102521' },
    { id: 'lounge', name: 'MEETING · CAFÉ', x: 18, z: 2, w: 11, d: 11, round: true, glass: true, color: '#17302d' },
  ],
  zones: [
    { id: 'engineering', island: 'studio', name: 'ENGINEERING', type: 'desks', x: -6, z: -3, cols: 2, rows: 2, color: '#7ce3bd' },
    { id: 'architecture', island: 'studio', name: 'ARCHITECTURE', type: 'desks', x: 0, z: -3, cols: 1, rows: 1, color: '#dc916c' },
    { id: 'research', island: 'studio', name: 'RESEARCH', type: 'desks', x: 6, z: -3, cols: 2, rows: 2, color: '#67a9ea' },
    { id: 'multimodal', island: 'studio', name: 'MULTIMODAL', type: 'desks', x: 0, z: 4, cols: 1, rows: 1, color: '#79b8f5' },
    { id: 'alert', island: 'studio', type: 'alert', x: 0, z: 0 },
    { id: 'orchestration', island: 'lab', name: 'ORCHESTRATION', type: 'ceo', x: -18, z: -4, color: '#71d8ad' },
    { id: 'servers', island: 'lab', name: 'SYSTEMS', type: 'servers', x: -18, z: 1, color: '#6ee1b2' },
    { id: 'meeting', island: 'lounge', name: 'REVIEW', type: 'meeting', x: 18, z: 0, color: '#d29b77' },
    { id: 'cafe', island: 'lounge', name: 'CAFÉ', type: 'cafe', x: 18, z: 5, color: '#d6a477' },
  ],
  bridges: [
    { from: 'studio', to: 'lab' },
    { from: 'studio', to: 'lounge' },
  ],
};

const reviewAgents = new Set<AgentId>(['chatgpt', 'claude']);

export function buildHiveAgents(
  activeIds: readonly AgentId[],
  activities: Partial<Record<AgentId, string>>,
): HiveAgentSnapshot[] {
  const active = new Set(activeIds);
  return AGENT_PROFILES.map((profile) => {
    const isActive = active.has(profile.id);
    return {
      ...profile,
      status: isActive ? (reviewAgents.has(profile.id) ? 'awaiting_approval' : 'running') : 'idle',
      task: isActive ? activities[profile.id] : undefined,
    };
  });
}

export interface ScenePoint {
  x: number;
  y: number;
}

const homePositions: Record<AgentId, ScenePoint> = {
  chatgpt: { x: 50, y: 34 },
  codex: { x: 68, y: 34 },
  claude: { x: 30, y: 34 },
  deepseek: { x: 27, y: 55 },
  gemini: { x: 72, y: 55 },
  perplexity: { x: 34, y: 75 },
  copilot: { x: 66, y: 75 },
};

const collaborationPositions: ScenePoint[] = [
  { x: 42, y: 52 },
  { x: 47, y: 53 },
  { x: 53, y: 53 },
  { x: 58, y: 52 },
];

export function buildArrivalRoute(agentId: AgentId): ScenePoint[] {
  const home = homePositions[agentId];
  return [
    { x: 50, y: 112 },
    { x: 50, y: 91 },
    { x: home.x > 50 ? home.x - 1 : home.x < 50 ? home.x + 1 : 50, y: 74 },
    home,
  ];
}

export function getAgentStagePosition(agentId: AgentId, active: boolean, phaseIndex: number): ScenePoint {
  if (!active) return homePositions[agentId];
  const offset = agentId === 'claude' ? 1 : Math.abs(agentId.charCodeAt(0) + phaseIndex) % collaborationPositions.length;
  return collaborationPositions[offset];
}

export function getAgentHomePosition(agentId: AgentId): ScenePoint {
  return homePositions[agentId];
}
