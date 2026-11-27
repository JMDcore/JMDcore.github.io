export type AgentId = 'chatgpt' | 'codex' | 'claude' | 'deepseek' | 'gemini' | 'perplexity' | 'copilot';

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
