import { StrictMode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { buildHiveAgents } from './agentOfficeSimulation';
import { AgentHiveScene } from './AgentHiveScene';

const agents = buildHiveAgents(['chatgpt', 'codex'], {
  chatgpt: 'Coordinando la misión',
  codex: 'Construyendo la escena',
});

describe('AgentHiveScene', () => {
  it('shows a usable fallback and the full roster when WebGL 2 is unavailable', () => {
    render(
      <AgentHiveScene
        agents={agents}
        selectedAgentId="chatgpt"
        paused={false}
        onSelect={() => undefined}
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent('La oficina 3D necesita WebGL 2');
    expect(screen.getAllByRole('button', { name: /Seleccionar/ })).toHaveLength(7);
  });

  it('keeps agent selection accessible outside the canvas', () => {
    const onSelect = vi.fn();
    render(
      <AgentHiveScene
        agents={agents}
        selectedAgentId="chatgpt"
        paused={false}
        onSelect={onSelect}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Seleccionar Codex' }));
    expect(onSelect).toHaveBeenCalledWith('codex');
  });

  it('does not duplicate its accessible scene during a StrictMode remount', () => {
    render(
      <StrictMode>
        <AgentHiveScene
          agents={agents}
          selectedAgentId="chatgpt"
          paused
          onSelect={() => undefined}
        />
      </StrictMode>,
    );

    expect(screen.getAllByRole('region', { name: 'Oficina tridimensional de agentes' })).toHaveLength(1);
    expect(screen.getAllByRole('button', { name: /Seleccionar/ })).toHaveLength(7);
  });
});
