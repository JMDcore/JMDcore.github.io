import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { portfolioContent } from '../content/portfolio';
import { useWindowStore } from '../window-manager/store';
import { DesktopShell } from './desktop/DesktopShell';
import { buildSearchIndex, searchPortfolio } from './spotlight/search';

describe('portfolio search', () => {
  const index = buildSearchIndex(portfolioContent);

  it('finds capabilities and projects without depending on casing or accents', () => {
    const results = searchPortfolio('AUTOMATIZACION', index);

    expect(results.some(({ id }) => id === 'skill-automation')).toBe(true);
    expect(results.some(({ id }) => id === 'project-changelens')).toBe(true);
  });

  it.each(['Shift', 'saul diaz', 'hotel nacar', 'turno de noche', 'cuadrante'])(
    'routes %s to the Shift project without linking a repository',
    (query) => {
      expect(searchPortfolio(query, index)[0].route).toEqual({ kind: 'project', projectId: 'shift' });
    },
  );

  it('ranks an exact project match first', () => {
    expect(searchPortfolio('clientflow', index)[0]).toMatchObject({
      id: 'project-clientflow',
      kind: 'project',
    });
  });

  it('returns only a compact set of primary actions for an empty query', () => {
    const results = searchPortfolio('', index);

    expect(results).toHaveLength(4);
    expect(results.every(({ kind }) => kind === 'action')).toBe(true);
  });
});

describe('advanced desktop navigation', () => {
  beforeEach(() => {
    window.location.hash = '#/';
    window.localStorage.clear();
    document.documentElement.dataset.motion = 'reduced';
    act(() => {
      useWindowStore.getState().resetDesktop({ width: 1440, height: 870 });
    });
  });

  afterEach(() => {
    delete document.documentElement.dataset.motion;
  });

  it('opens Spotlight from its button and activates a result', () => {
    render(<DesktopShell />);

    fireEvent.click(within(screen.getByRole('toolbar', { name: 'Barra de menú' })).getByRole('button', { name: 'Abrir Spotlight' }));
    const search = screen.getByRole('searchbox', { name: 'Buscar en el portfolio' });
    fireEvent.change(search, { target: { value: 'ClientFlow' } });
    fireEvent.click(screen.getByRole('option', { name: /Proyecto ClientFlow/ }));

    expect(window.location.hash).toBe('#/projects/clientflow');
    expect(screen.queryByRole('dialog', { name: 'Spotlight' })).not.toBeInTheDocument();
  });

  it('supports Ctrl/Cmd+K, closes with Escape and restores focus', async () => {
    render(<DesktopShell />);
    const trigger = within(screen.getByRole('toolbar', { name: 'Barra de menú' })).getByRole('button', { name: 'Abrir Spotlight' });

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByRole('dialog', { name: 'Spotlight' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Buscar en el portfolio' })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(screen.queryByRole('dialog', { name: 'Spotlight' })).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('shows every window in Mission Control and restores minimized windows', () => {
    render(<DesktopShell />);
    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));

    fireEvent.click(screen.getAllByRole('button', { name: 'Mostrar Mission Control' })[0]);

    expect(screen.getByRole('dialog', { name: 'Mission Control' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Restaurar Perfil/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Activar Proyectos/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Restaurar Perfil/ }));

    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: 'Mission Control' })).not.toBeInTheDocument();
  });

  it('makes the desktop inert while Mission Control is open and restores launcher focus', async () => {
    render(<DesktopShell />);
    const trigger = screen.getAllByRole('button', { name: 'Mostrar Mission Control' })[0];
    fireEvent.click(trigger);

    expect(document.querySelector('.desktop-shell__surface')).toHaveAttribute('inert');
    expect(screen.getByRole('button', { name: 'Cerrar Mission Control' })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('preserves Terminal history while minimizing and restoring its window', () => {
    render(<DesktopShell />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir Terminal' }));
    const command = screen.getByRole('textbox', { name: 'Comando' });
    fireEvent.change(command, { target: { value: 'whoami' } });
    fireEvent.submit(command.closest('form')!);
    expect(screen.getByText(/José Miguel Díaz —/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Terminal' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir Terminal' }));

    expect(screen.getByText(/José Miguel Díaz —/)).toBeInTheDocument();
  });
});
