import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { portfolioContent } from '../content/portfolio';
import { useWindowStore } from '../window-manager/store';
import { CvApp } from './cv/CvApp';
import { FinderApp } from './finder/FinderApp';
import { SystemMonitorApp } from './monitor/SystemMonitorApp';
import { SettingsApp } from './settings/SettingsApp';
import {
  executeTerminalCommand,
  type TerminalCommandContext,
} from './terminal/commands';
import { TimelineApp } from './timeline/TimelineApp';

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

  it('Finder exposes only the known virtual portfolio nodes', () => {
    render(<FinderApp />);

    expect(screen.getByRole('treeitem', { name: /Proyectos/ })).toBeInTheDocument();
    expect(screen.getByRole('treeitem', { name: /Academy/ })).toBeInTheDocument();
    expect(screen.queryByText(/node_modules|C:\\/i)).not.toBeInTheDocument();
  });

  it('Timeline renders verified entries in reverse chronological order', () => {
    render(<TimelineApp />);
    const entries = screen.getAllByRole('listitem');

    expect(within(entries[0]).getByText('Grado en Ingeniería Informática')).toBeInTheDocument();
    expect(within(entries[1]).getByText('SpoofScope · proyecto principal')).toBeInTheDocument();
    expect(within(entries[2]).getByText('HookShield · seguridad de webhooks')).toBeInTheDocument();
    expect(within(entries[3]).getByText('ChangeLens · observabilidad web')).toBeInTheDocument();
    expect(within(entries[4]).getByText('ClientFlow · producto web')).toBeInTheDocument();
    expect(within(entries[5]).getByText('Introducción a la IA generativa')).toBeInTheDocument();
  });

  it('Timeline derives its verified summary and exposes evidence-backed actions', () => {
    render(<TimelineApp />);
    const summary = screen.getByRole('region', { name: 'Resumen de trayectoria' });

    expect(within(summary).getByText('06')).toBeInTheDocument();
    expect(within(summary).getByText('Hitos verificados')).toBeInTheDocument();
    expect(within(summary).getByText('04')).toBeInTheDocument();
    expect(within(summary).getByText('Proyectos técnicos')).toBeInTheDocument();
    expect(within(summary).getByText('01')).toBeInTheDocument();
    expect(within(summary).getByText('Credencial pública')).toBeInTheDocument();
    expect(screen.getAllByText('Repositorio público · GitHub')).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Verificar credencial' })).toHaveAttribute(
      'href',
      portfolioContent.credentials[0].verificationUrl,
    );
  });

  it('Timeline opens a project milestone inside the existing Projects application', () => {
    act(() => useWindowStore.getState().dispatch({ type: 'close', windowId: 'window-projects' }));
    window.history.replaceState(null, '', '#/app/timeline');
    render(<TimelineApp />);

    fireEvent.click(screen.getByRole('button', { name: 'Explorar SpoofScope' }));

    expect(window.location.hash).toBe('#/projects/spoofscope');
    expect(useWindowStore.getState().windows.some(({ appId }) => appId === 'projects')).toBe(true);
  });

  it('Monitor labels runtime information as local session data', () => {
    render(<SystemMonitorApp />);

    expect(screen.getByText('Sesión local')).toBeInTheDocument();
    expect(screen.getByText(/No representa telemetría del servidor/)).toBeInTheDocument();
  });

  it('CV renders a native professional profile without document or PDF chrome', () => {
    render(<CvApp />);
    const profile = screen.getByRole('article', { name: 'Perfil profesional de José Miguel Díaz' });

    expect(within(profile).queryByRole('document')).not.toBeInTheDocument();
    expect(within(profile).queryByText(/PDF|Descargar CV/i)).not.toBeInTheDocument();
    expect(within(profile).getByRole('heading', { name: 'José Miguel Díaz' })).toBeInTheDocument();
    expect(within(profile).getByText('Tenerife, Islas Canarias')).toBeInTheDocument();
    expect(within(profile).getByRole('heading', { name: 'Proyectos destacados' })).toBeInTheDocument();
    const projectList = profile.querySelector<HTMLElement>('.cv-web__project-list');
    expect(projectList).not.toBeNull();
    expect(within(projectList!).getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent)).toEqual([
      'SpoofScope',
      'HookShield',
      'ClientFlow',
      'ChangeLens',
    ]);
    expect(within(profile).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      portfolioContent.cv.contact.github,
    );
    expect(within(profile).getByRole('heading', { name: 'Especialización' })).toBeInTheDocument();
    expect(within(profile).getByRole('heading', { name: 'Formación actual' })).toBeInTheDocument();
    expect(within(profile).queryByText(/experiencia laboral/i)).not.toBeInTheDocument();
    expect(within(profile).queryByText(/idiomas/i)).not.toBeInTheDocument();
  });

  it('Settings controls visual preferences and can restore the living desktop', () => {
    act(() => useWindowStore.getState().dispatch({ type: 'open', appId: 'settings' }));
    render(<SettingsApp />);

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
