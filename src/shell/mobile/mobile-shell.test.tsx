import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioRouter } from '../../routing/PortfolioRouter';
import { useWindowStore } from '../../window-manager/store';
import { PortfolioShell } from '../PortfolioShell';
import { MobileShell } from './MobileShell';

function installMediaController(initialMobile = true) {
  let mobile = initialMobile;
  const listeners = new Map<string, Set<() => void>>();
  vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query === '(max-width: 767px)' ? mobile : false;
    },
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: () => void) => {
      const queryListeners = listeners.get(query) ?? new Set();
      queryListeners.add(listener);
      listeners.set(query, queryListeners);
    },
    removeEventListener: (_type: string, listener: () => void) => listeners.get(query)?.delete(listener),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })));

  return {
    setMobile(value: boolean) {
      mobile = value;
      listeners.get('(max-width: 767px)')?.forEach((listener) => listener());
    },
  };
}

describe('adaptive mobile home', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '#/');
    window.sessionStorage.setItem('jmdcore-os:boot-seen', 'true');
    act(() => useWindowStore.getState().resetDesktop({ width: 1440, height: 870 }));
  });

  it('renders profile and system widgets, seven apps and a priority dock', () => {
    const { container } = render(<PortfolioRouter><MobileShell /></PortfolioRouter>);

    expect(screen.getByRole('img', { name: 'Fotografía de José Miguel Díaz' })).toBeInTheDocument();
    expect(container.querySelector('.mobile-home__header [data-brand-mark="symbol"]')).toBeInTheDocument();
    expect(screen.getByText('JMDCore OS')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'José Miguel Díaz' })).toBeInTheDocument();
    expect(screen.getByText('Ingeniería Informática · IA aplicada · Automatización')).toBeInTheDocument();
    expect(screen.getByText('Tenerife, Islas Canarias')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /IA aplicada, automatización y software/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Estado del sistema' })).toBeInTheDocument();
    expect(screen.getByText('7 instaladas')).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'Todas las aplicaciones' })).getAllByRole('button')).toHaveLength(7);
    expect(within(screen.getByRole('toolbar', { name: 'Aplicaciones prioritarias' })).getAllByRole('button')).toHaveLength(4);
  });

  it('opens apps full screen and returns home with UI and browser navigation', async () => {
    render(<PortfolioRouter><MobileShell /></PortfolioRouter>);
    const grid = screen.getByRole('navigation', { name: 'Todas las aplicaciones' });

    fireEvent.click(within(grid).getByRole('button', { name: 'Abrir Proyectos' }));
    expect(screen.getByRole('main', { name: 'Aplicación Proyectos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'SpoofScope' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Volver al inicio' }));
    expect(screen.getByRole('navigation', { name: 'Todas las aplicaciones' })).toBeInTheDocument();

    fireEvent.click(within(screen.getByRole('navigation', { name: 'Todas las aplicaciones' })).getByRole('button', { name: 'Abrir Perfil' }));
    act(() => window.history.back());
    await waitFor(() => expect(screen.getByRole('navigation', { name: 'Todas las aplicaciones' })).toBeInTheDocument());
  });

  it('preserves a deep project route while switching between desktop and mobile', async () => {
    window.history.replaceState(null, '', '#/projects/clientflow');
    const media = installMediaController(false);
    render(<PortfolioShell />);

    expect(screen.getByRole('dialog', { name: 'Proyectos' })).toBeInTheDocument();

    act(() => media.setMobile(true));
    expect(screen.getByRole('main', { name: 'Aplicación Proyectos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ClientFlow' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: 'Proyectos' })).not.toBeInTheDocument();

    act(() => media.setMobile(false));
    const projectsWindow = await screen.findByRole('dialog', { name: 'Proyectos' });
    expect(projectsWindow).toHaveClass('window-frame--active');
    const projectState = useWindowStore.getState().windows.find(({ appId }) => appId === 'projects');
    expect(projectState?.geometry.width).toBeGreaterThan(0);
    expect(projectState?.geometry.height).toBeGreaterThan(0);
  });

  it('preserves an app opened from the desktop dock when switching to mobile', () => {
    const media = installMediaController(false);
    render(<PortfolioShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir Terminal' }));
    expect(window.location.hash).toBe('#/app/terminal');

    act(() => media.setMobile(true));
    expect(screen.getByRole('main', { name: 'Aplicación Terminal' })).toBeInTheDocument();
  });

  it('starts the guided visit from mobile and leaves the activated app operable', async () => {
    installMediaController(true);
    render(<PortfolioShell />);

    fireEvent.click(screen.getByRole('button', {
      name: 'Descubrir JMDCore Una visita guiada por el escritorio',
    }));
    expect(screen.getByRole('dialog', { name: 'Descubrir JMDCore' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar visita' }));

    expect(screen.getByRole('main', { name: 'Aplicación Perfil' })).toBeInTheDocument();
    const homeButton = screen.getByRole('button', { name: 'Volver al inicio' });
    await waitFor(() => expect(homeButton).toHaveFocus());
    fireEvent.click(homeButton);
    expect(screen.getByRole('navigation', { name: 'Todas las aplicaciones' })).toBeInTheDocument();
  });
});
