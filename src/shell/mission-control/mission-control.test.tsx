import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { WindowInstance } from '../../window-manager/types';
import { MissionControl } from './MissionControl';

const windows: WindowInstance[] = [
  {
    id: 'window-profile',
    appId: 'profile',
    geometry: { x: 20, y: 20, width: 900, height: 650 },
    minimized: true,
    maximized: false,
    zIndex: 3,
  },
  {
    id: 'window-projects',
    appId: 'projects',
    geometry: { x: 300, y: 180, width: 800, height: 600 },
    minimized: false,
    maximized: false,
    zIndex: 7,
  },
];

describe('MissionControl', () => {
  it('presents windows by depth with real icon and active/minimized state', () => {
    const onSelect = vi.fn();
    render(
      <MissionControl
        windows={windows}
        focusedWindowId="window-projects"
        onClose={vi.fn()}
        onSelect={onSelect}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Ventanas abiertas' })).toBeInTheDocument();
    expect(screen.queryByText('Todo tu portfolio, de un vistazo.')).not.toBeInTheDocument();
    const projects = screen.getByRole('button', { name: /^Activar Proyectos/ });
    const profile = screen.getByRole('button', { name: /^Restaurar Perfil/ });
    expect(projects).toHaveAttribute('data-mission-index', '0');
    expect(projects).toHaveAttribute('data-active', 'true');
    expect(projects.querySelector('[data-app-icon="projects"]')).toBeInTheDocument();
    expect(profile).toHaveAttribute('data-mission-index', '1');
    expect(profile).toHaveAttribute('data-minimized', 'true');
    expect(profile.querySelector('[data-app-icon="profile"]')).toBeInTheDocument();

    fireEvent.click(profile);
    expect(onSelect).toHaveBeenCalledWith(windows[0]);
  });
});
