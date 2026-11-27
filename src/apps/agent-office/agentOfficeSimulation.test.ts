import { describe, expect, it } from 'vitest';
import { AGENT_HIVE_LAYOUT, AGENT_PROFILES, buildHiveAgents } from './agentOfficeSimulation';

describe('Agent Hive mission state', () => {
  it('keeps seven stable specialists mapped to meaningful rooms and models', () => {
    expect(AGENT_PROFILES.map(({ id }) => id)).toEqual([
      'chatgpt', 'codex', 'claude', 'deepseek', 'gemini', 'perplexity', 'copilot',
    ]);
    expect(AGENT_PROFILES.find(({ id }) => id === 'codex')).toMatchObject({
      room: 'engineering',
      model: { provider: 'openai', short: 'CX' },
    });
    expect(AGENT_PROFILES.find(({ id }) => id === 'perplexity')).toMatchObject({
      room: 'research',
      model: { provider: 'other', short: 'PX' },
    });
  });

  it('sends builders to work, reviewers to the meeting room and inactive agents to the cafe', () => {
    const snapshot = buildHiveAgents(
      ['codex', 'claude'],
      { codex: 'Implementando el motor 3D', claude: 'Revisando la arquitectura' },
    );

    expect(snapshot.find(({ id }) => id === 'codex')).toMatchObject({ status: 'running', task: 'Implementando el motor 3D' });
    expect(snapshot.find(({ id }) => id === 'claude')).toMatchObject({ status: 'awaiting_approval', task: 'Revisando la arquitectura' });
    expect(snapshot.find(({ id }) => id === 'gemini')).toMatchObject({ status: 'idle', task: undefined });
  });

  it('replaces stale activity when the next phase arrives', () => {
    const next = buildHiveAgents(['gemini'], { gemini: 'Procesando contexto multimodal' });

    expect(next.find(({ id }) => id === 'codex')).toMatchObject({ status: 'idle', task: undefined });
    expect(next.find(({ id }) => id === 'gemini')).toMatchObject({ status: 'running', task: 'Procesando contexto multimodal' });
  });

  it('defines a connected three-area office with work, meeting, cafe and server zones', () => {
    expect(AGENT_HIVE_LAYOUT.islands.map(({ id }) => id)).toEqual(['studio', 'lab', 'lounge']);
    expect(AGENT_HIVE_LAYOUT.bridges).toEqual([
      { from: 'studio', to: 'lab' },
      { from: 'studio', to: 'lounge' },
    ]);
    expect(AGENT_HIVE_LAYOUT.zones.map(({ type }) => type)).toEqual(expect.arrayContaining(['desks', 'ceo', 'servers', 'meeting', 'cafe', 'alert']));
  });
});
