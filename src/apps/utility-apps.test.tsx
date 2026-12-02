import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { portfolioContent } from '../content/portfolio';
import { useWindowStore } from '../window-manager/store';
import { formatCredentialCount } from './finder/FinderApp';
import { SettingsApp } from './settings/SettingsApp';
import {
  executeTerminalCommand,
  type TerminalCommandContext,
} from './terminal/commands';

function commandContext(): TerminalCommandContext {
  return {
    now: 65_000,
    sessionStartedAt: 5_000,
    openApp: vi.fn(),
    navigate: vi.fn(),
  };
}

describe('safe terminal commands', () => {
  it.each([
    ['help', 'Comandos disponibles'],
    ['whoami', portfolioContent.profile.name],
    ['ls', 'projects/'],
    ['projects', 'ClientFlow'],
    ['skills', 'Automatización'],
    ['education', 'Grado en Ingeniería Informática'],
    ['contact', portfolioContent.contact.email],
    ['appearance', 'Crystal Day'],
    ['uptime', '1 min'],
  ])('executes %s from a fixed command table', (command, expected) => {
    expect(executeTerminalCommand(command, commandContext()).lines.join('\n')).toContain(expected);
  });

  it('opens known applications through a controlled command', () => {
    const context = commandContext();

    expect(executeTerminalCommand('open projects', context).lines[0]).toContain('Proyectos');
    expect(context.openApp).toHaveBeenCalledWith('projects');
    expect(context.navigate).toHaveBeenCalledWith({ kind: 'app', appId: 'projects' });
  });

  it('exposes only the curated application set through ls and open', () => {
    const context = commandContext();
    const directories = executeTerminalCommand('ls', context).lines.join(' ');

    expect(directories).toBe('profile/ projects/ finder/ academy/ terminal/ contact/ settings/');
    expect(executeTerminalCommand('open monitor', context).lines.join(' ')).toContain('Comando no reconocido');
    expect(context.openApp).not.toHaveBeenCalled();
    expect(context.navigate).not.toHaveBeenCalled();
  });

  it('clears terminal output without executing external code', () => {
    expect(executeTerminalCommand('clear', commandContext())).toMatchObject({ clear: true });

    for (const input of ['javascript:alert(1)', 'rm -rf /', 'unknown-command', '__proto__', 'constructor']) {
      expect(executeTerminalCommand(input, commandContext()).lines.join(' ')).toContain(
        'Comando no reconocido',
      );
    }
  });
});

describe('portfolio utility applications', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.motion;
    delete document.documentElement.dataset.transparency;
    delete document.documentElement.dataset.contrast;
    act(() => useWindowStore.getState().resetDesktop({ width: 1440, height: 870 }));
  });

  it('Settings controls visual preferences and can restore the living desktop', () => {
    act(() => useWindowStore.getState().dispatch({ type: 'open', appId: 'settings' }));
    render(<SettingsApp />);

    expect(screen.getByRole('heading', { name: 'Ajustes' })).toBeInTheDocument();
    expect(screen.queryByText('Hazlo tuyo.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Reducir movimiento' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Reducir transparencias' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Aumentar contraste' }));

    expect(document.documentElement.dataset.motion).toBe('reduced');
    expect(document.documentElement.dataset.transparency).toBe('reduced');
    expect(document.documentElement.dataset.contrast).toBe('high');

    fireEvent.click(screen.getByRole('button', { name: 'Restaurar escritorio' }));
    expect(useWindowStore.getState().windows.map(({ appId }) => appId)).toEqual([
      'profile',
      'projects',
      'academy',
    ]);
  });

  it('reapplies saved visual preferences when Settings mounts again', () => {
    const first = render(<SettingsApp />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Reducir movimiento' }));
    first.unmount();
    delete document.documentElement.dataset.motion;

    render(<SettingsApp />);

    expect(screen.getByRole('checkbox', { name: 'Reducir movimiento' })).toBeChecked();
    expect(document.documentElement.dataset.motion).toBe('reduced');
  });
});

describe('Finder credential summary', () => {
  it('uses singular and plural labels as the Academy catalog grows', () => {
    expect(formatCredentialCount(1)).toBe('1 credencial verificada');
    expect(formatCredentialCount(2)).toBe('2 credenciales verificadas');
    expect(formatCredentialCount(12)).toBe('12 credenciales verificadas');
  });
});
