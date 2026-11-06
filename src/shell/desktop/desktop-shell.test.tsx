import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioShell } from '../PortfolioShell';
import { DesktopShell } from './DesktopShell';
import { useWindowStore } from '../../window-manager/store';

function setMediaPreference(reducedMotion: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' && reducedMotion,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

describe('DesktopShell', () => {
  beforeEach(() => {
    setMediaPreference(false);
    window.localStorage.clear();
    window.sessionStorage.clear();
    document.documentElement.classList.remove('no-backdrop-filter');
    act(() => {
      useWindowStore.getState().resetDesktop({ width: 1440, height: 870 });
    });
  });

  it('renders the top bar, dock and approved living desktop windows', () => {
    render(<DesktopShell />);

    expect(screen.getByRole('toolbar', { name: 'Barra de menú' })).toBeInTheDocument();
    expect(screen.getByRole('toolbar', { name: 'Aplicaciones' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Monitor del sistema' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Proyectos' })).toBeInTheDocument();
  });

  it('provides accessible controls and keeps minimized apps available in the dock', () => {
    render(<DesktopShell />);

    expect(screen.getByRole('button', { name: 'Cerrar Perfil' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Minimizar Perfil' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Maximizar Perfil' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));

    expect(screen.queryByRole('dialog', { name: 'Perfil' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir Perfil' })).toHaveAttribute(
      'data-open',
      'true',
    );
  });

  it('turns Archivo, Ventana and Ayuda into functional desktop menus', () => {
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Archivo' }));
    const fileMenu = screen.getByRole('menu', { name: 'Archivo' });
    fireEvent.click(within(fileMenu).getByRole('menuitem', { name: 'Abrir Spotlight' }));
    expect(screen.getByRole('dialog', { name: 'Spotlight' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });

    fireEvent.click(screen.getByRole('button', { name: 'Ventana' }));
    const windowMenu = screen.getByRole('menu', { name: 'Ventana' });
    fireEvent.click(within(windowMenu).getByRole('menuitem', { name: 'Minimizar Perfil' }));
    expect(screen.queryByRole('dialog', { name: 'Perfil' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Archivo' }));
    fireEvent.click(within(screen.getByRole('menu', { name: 'Archivo' })).getByRole('menuitem', { name: 'Restablecer escritorio' }));
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ayuda' }));
    fireEvent.click(within(screen.getByRole('menu', { name: 'Ayuda' })).getByRole('menuitem', { name: 'Abrir Contacto' }));
    expect(screen.getByRole('dialog', { name: 'Contacto' })).toBeInTheDocument();
  });

  it('uses an opaque glass fallback when backdrop filters are unavailable', () => {
    document.documentElement.classList.add('no-backdrop-filter');

    render(<DesktopShell />);

    expect(screen.getByRole('dialog', { name: 'Perfil' })).toHaveClass(
      'glass-surface--opaque',
    );
  });

  it('starts the guided visit from the menu bar and restores its trigger', async () => {
    window.sessionStorage.setItem('jmdcore-os:boot-seen', 'true');
    render(<PortfolioShell />);

    const trigger = screen.getByRole('button', { name: 'Descubrir JMDCore' });
    fireEvent.click(trigger);

    expect(screen.getByRole('dialog', { name: 'Descubrir JMDCore' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar visita' }));

    expect(screen.queryByRole('dialog', { name: 'Descubrir JMDCore' })).not.toBeInTheDocument();
    await vi.waitFor(() => expect(trigger).toHaveFocus());
  });

  it('starts the guided visit from Ayuda and restores the persistent menu trigger', async () => {
    window.sessionStorage.setItem('jmdcore-os:boot-seen', 'true');
    render(<PortfolioShell />);

    const trigger = screen.getByRole('button', { name: 'Ayuda' });
    fireEvent.click(trigger);
    fireEvent.click(within(screen.getByRole('menu', { name: 'Ayuda' })).getByRole('menuitem', { name: 'Iniciar visita guiada' }));

    expect(screen.getByRole('dialog', { name: 'Descubrir JMDCore' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar visita' }));

    await vi.waitFor(() => expect(trigger).toHaveFocus());
  });
});

describe('PortfolioShell boot behavior', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    act(() => {
      useWindowStore.getState().resetDesktop({ width: 1440, height: 870 });
    });
  });

  it('skips the boot screen when reduced motion is preferred', () => {
    setMediaPreference(true);

    render(<PortfolioShell />);

    expect(screen.queryByText('Iniciando JMDCore OS')).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeInTheDocument();
  });
});
