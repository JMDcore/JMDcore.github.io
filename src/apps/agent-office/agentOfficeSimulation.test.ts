import { describe, expect, it } from 'vitest';
import { buildArrivalRoute, getAgentStagePosition } from './agentOfficeSimulation';

describe('agent office simulation', () => {
  it('routes an arriving agent through the hidden lobby before its workstation', () => {
    expect(buildArrivalRoute('codex')).toEqual([
      { x: 50, y: 112 },
      { x: 50, y: 91 },
      { x: 67, y: 74 },
      { x: 68, y: 34 },
    ]);
  });

  it('moves active agents into the collaboration stage and returns idle agents home', () => {
    expect(getAgentStagePosition('claude', true, 2)).toEqual({ x: 47, y: 53 });
    expect(getAgentStagePosition('claude', false, 2)).toEqual({ x: 30, y: 34 });
  });
});
