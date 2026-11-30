import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioShell } from '../PortfolioShell';
import { DesktopShell } from './DesktopShell';
import { useWindowStore } from '../../window-manager/store';

type AnimateElement = (
  keyframes: Keyframe[] | PropertyIndexedKeyframes | null,
  options?: number | KeyframeAnimationOptions,
) => Animation;

const originalAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'animate');

function installControlledAnimations() {
  const finishers: Array<() => void> = [];
  const animate = vi.fn<AnimateElement>(() => {
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => { finish = resolve; });
    finishers.push(finish);
    return { finished } as unknown as Animation;
  });
  Object.defineProperty(HTMLElement.prototype, 'animate', {
    configurable: true,
    value: animate,
  });
  return { animate, finishers };
}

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
    Object.defineProperty(HTMLElement.prototype, 'animate', {
      configurable: true,
      value: undefined,
    });
    window.localStorage.clear();
    window.sessionStorage.clear();
    document.documentElement.classList.remove('no-backdrop-filter');
    act(() => {
      useWindowStore.getState().resetDesktop({ width: 1440, height: 870 });
    });
  });

  afterEach(() => {
    delete document.documentElement.dataset.motion;
    if (originalAnimate) {
      Object.defineProperty(HTMLElement.prototype, 'animate', originalAnimate);
    } else {
      delete (HTMLElement.prototype as Partial<HTMLElement>).animate;
    }
    vi.unstubAllGlobals();
  });

  it('renders the top bar, dock and approved living desktop windows', () => {
    const { container } = render(<DesktopShell />);

    const topBar = screen.getByRole('toolbar', { name: 'Barra de menú' });
    expect(topBar).toBeInTheDocument();
    expect(topBar.querySelector('[data-brand-mark="symbol"]')).toBeInTheDocument();
    expect(within(topBar).getByRole('img', { name: 'JMDCore OS' })).toBeInTheDocument();
    expect(within(topBar).queryByText('JM')).not.toBeInTheDocument();
    expect(container.querySelectorAll('[data-brand-mark="symbol"]')).toHaveLength(1);
    expect(screen.getByRole('toolbar', { name: 'Aplicaciones' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Proyectos' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Academy' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: 'Monitor del sistema' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Abrir Agent Studio' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Abrir Monitor del sistema' })).not.toBeInTheDocument();
    const dock = screen.getByRole('toolbar', { name: 'Aplicaciones' });
    expect(within(dock).getAllByRole('button').map((button) => button.getAttribute('aria-label'))).toEqual([
      'Abrir Finder',
      'Abrir Perfil',
      'Abrir Proyectos',
      'Abrir Academy',
      'Abrir Terminal',
      'Abrir Contacto',
      'Abrir Spotlight',
      'Mostrar Mission Control',
    ]);
    expect(within(dock).queryByRole('button', { name: 'Abrir Ajustes' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Abrir Timeline' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Abrir CV' })).not.toBeInTheDocument();
    expect(within(dock).getAllByRole('button')).toHaveLength(8);
  });

  it('opens Finder and Spotlight from their dedicated Dock controls', async () => {
    render(<DesktopShell />);
    const dock = screen.getByRole('toolbar', { name: 'Aplicaciones' });

    fireEvent.click(within(dock).getByRole('button', { name: 'Abrir Finder' }));
    const finder = screen.getByRole('dialog', { name: 'Finder' });
    expect(within(finder).getByRole('treeitem', { name: /Proyectos/ })).toBeInTheDocument();
    expect(within(finder).queryByRole('treeitem', { name: /Timeline/ })).not.toBeInTheDocument();

    const spotlight = within(dock).getByRole('button', { name: 'Abrir Spotlight' });
    fireEvent.click(spotlight);
    expect(screen.getByRole('dialog', { name: 'Spotlight' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(spotlight).toHaveFocus());
  });

  it('turns the desktop note into a working CV request widget', () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<DesktopShell />);

    const widget = screen.getByRole('region', { name: 'Contacto y CV' });
    const email = within(widget).getByRole('textbox', { name: 'Correo para recibir el CV' });
    const request = within(widget).getByRole('button', { name: 'Solicitar CV' });

    expect(request).toBeDisabled();
    fireEvent.change(email, { target: { value: 'visitor@example.com' } });
    expect(request).toBeEnabled();
    fireEvent.click(request);

    expect(open).toHaveBeenCalledWith(
      expect.stringContaining('mailto:jmdcore.dev@gmail.com?subject=Solicitud%20de%20CV%20t%C3%A9cnico'),
      '_self',
    );
    expect(open.mock.calls[0]?.[0]).toContain('visitor%40example.com');
  });

  it('keeps the CV mini window compact and collapsible', () => {
    render(<DesktopShell />);

    const widget = screen.getByRole('region', { name: 'Contacto y CV' });
    expect(within(widget).queryByText('Construyendo productos y terminando el grado.')).not.toBeInTheDocument();

    const collapse = within(widget).getByRole('button', { name: 'Contraer solicitud de CV' });
    expect(collapse).toHaveAttribute('aria-expanded', 'true');
    expect(within(widget).getByRole('textbox', { name: 'Correo para recibir el CV' })).toBeInTheDocument();

    fireEvent.click(collapse);

    expect(within(widget).queryByRole('textbox', { name: 'Correo para recibir el CV' })).not.toBeInTheDocument();
    expect(within(widget).getByRole('button', { name: 'Expandir solicitud de CV' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('moves a continuous Dock wave with pointer and keyboard, then settles at rest', () => {
    render(<DesktopShell />);
    const dock = screen.getByRole('toolbar', { name: 'Aplicaciones' });
    const apps = within(dock).getAllByRole('button');
    apps.forEach((app, index) => {
      app.getBoundingClientRect = vi.fn(() => new DOMRect(index * 75, 0, 50, 50));
    });

    fireEvent.pointerMove(dock, { clientX: 25 });
    expect(apps[0]).toHaveStyle({ '--dock-scale': '1.42', '--dock-lift': '18px' });
    expect(apps[1]).toHaveStyle({ '--dock-scale': '1.21', '--dock-lift': '9px' });
    expect(apps[2]).toHaveStyle({ '--dock-scale': '1', '--dock-lift': '0px' });

    fireEvent.pointerLeave(dock);
    expect(apps[0]).toHaveStyle({ '--dock-scale': '1', '--dock-lift': '0px' });

    fireEvent.focus(apps[2]);
    expect(apps[2]).toHaveStyle({ '--dock-scale': '1.42', '--dock-lift': '18px' });
    expect(apps[1]).toHaveStyle({ '--dock-scale': '1.21', '--dock-lift': '9px' });
  });

  it('coalesces rapid Dock pointer moves into one layout pass per frame', () => {
    const frames = new Map<number, FrameRequestCallback>();
    let nextFrame = 1;
    const requestFrame = vi.fn((callback: FrameRequestCallback) => {
      const id = nextFrame++;
      frames.set(id, callback);
      return id;
    });
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn((id: number) => frames.delete(id)));

    render(<DesktopShell />);
    const dock = screen.getByRole('toolbar', { name: 'Aplicaciones' });
    const apps = within(dock).getAllByRole('button');
    const rectReaders = apps.map((app, index) => {
      const reader = vi.fn(() => new DOMRect(index * 75, 0, 50, 50));
      app.getBoundingClientRect = reader;
      return reader;
    });

    fireEvent.pointerMove(dock, { clientX: 25 });
    fireEvent.pointerMove(dock, { clientX: 50 });
    fireEvent.pointerMove(dock, { clientX: 75 });
    fireEvent.pointerMove(dock, { clientX: 100 });

    expect(requestFrame).toHaveBeenCalledOnce();
    rectReaders.forEach((reader) => expect(reader).not.toHaveBeenCalled());

    const [frameId, frame] = [...frames.entries()][0]!;
    frames.delete(frameId);
    act(() => frame(16));

    rectReaders.forEach((reader) => expect(reader).toHaveBeenCalledOnce());
    expect(apps[1]).toHaveStyle({ '--dock-scale': '1.42', '--dock-lift': '18px' });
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

  it('keeps Perfil visible until its minimize animation finishes', async () => {
    const { animate, finishers } = installControlledAnimations();
    render(<DesktopShell />);
    const profile = screen.getByRole('dialog', { name: 'Perfil' });

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));

    expect(profile).toBeVisible();
    expect(profile).toHaveAttribute('data-window-transition', 'minimize');
    expect(animate).toHaveBeenCalledOnce();

    await act(async () => {
      finishers[0]?.();
      await Promise.resolve();
    });
    expect(screen.queryByRole('dialog', { name: 'Perfil' })).not.toBeInTheDocument();
  });

  it('keeps Perfil attached until its close animation finishes and ignores a duplicate request', async () => {
    const { animate, finishers } = installControlledAnimations();
    render(<DesktopShell />);
    const close = screen.getByRole('button', { name: 'Cerrar Perfil' });

    fireEvent.click(close);
    fireEvent.click(close);

    expect(screen.getByRole('dialog', { name: 'Perfil' })).toHaveAttribute('data-window-transition', 'close');
    expect(animate).toHaveBeenCalledOnce();

    await act(async () => {
      finishers[0]?.();
      await Promise.resolve();
    });
    expect(screen.queryByRole('dialog', { name: 'Perfil' })).not.toBeInTheDocument();
  });

  it('restores a minimized window from its Dock icon', async () => {
    const { animate, finishers } = installControlledAnimations();
    let nextFrame: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      nextFrame = callback;
      return 1;
    }));
    act(() => useWindowStore.getState().dispatch({ type: 'minimize', windowId: 'window-profile' }));
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir Perfil' }));
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
    expect(animate).not.toHaveBeenCalled();

    nextFrame?.(0);
    expect(animate).toHaveBeenCalledOnce();
    expect(screen.getByRole('dialog', { name: 'Perfil' })).toHaveAttribute('data-window-transition', 'restore');
    finishers[0]?.();
  });

  it('launches a closed app from its Dock icon without delaying the open state', async () => {
    const { animate, finishers } = installControlledAnimations();
    let nextFrame: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      nextFrame = callback;
      return 1;
    }));
    render(<DesktopShell />);
    const contactDock = screen.getByRole('button', { name: 'Abrir Contacto' });

    fireEvent.click(contactDock);

    expect(screen.getByRole('dialog', { name: 'Contacto' })).toBeVisible();
    expect(contactDock).toHaveAttribute('data-dock-launching', 'true');
    expect(animate).toHaveBeenCalledOnce();
    nextFrame?.(0);
    expect(screen.getByRole('dialog', { name: 'Contacto' })).toHaveAttribute('data-window-transition', 'open');
    expect(animate).toHaveBeenCalledTimes(2);

    await act(async () => {
      finishers.forEach((finish) => finish());
      await Promise.resolve();
    });
    expect(contactDock).not.toHaveAttribute('data-dock-launching');
  });

  it('focuses an already open app without replaying its launch', () => {
    const { animate } = installControlledAnimations();
    render(<DesktopShell />);
    const profileDock = screen.getByRole('button', { name: 'Abrir Perfil' });

    fireEvent.click(profileDock);

    expect(animate).not.toHaveBeenCalled();
    expect(profileDock).not.toHaveAttribute('data-dock-launching');
    expect(useWindowStore.getState().focusedWindowId).toBe('window-profile');
  });

  it('opens a closed app immediately without launch decoration under reduced motion', () => {
    const { animate } = installControlledAnimations();
    document.documentElement.dataset.motion = 'reduced';
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir Contacto' }));

    expect(screen.getByRole('dialog', { name: 'Contacto' })).toBeVisible();
    expect(animate).not.toHaveBeenCalled();
  });

  it('maximizes state immediately and animates from the previous geometry after layout', async () => {
    const { animate, finishers } = installControlledAnimations();
    let nextFrame: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      nextFrame = callback;
      return 1;
    }));
    render(<DesktopShell />);
    const profile = screen.getByRole('dialog', { name: 'Perfil' });
    const wrapper = profile.parentElement!;
    wrapper.getBoundingClientRect = vi.fn(() => new DOMRect(200, 100, 800, 600));
    profile.getBoundingClientRect = vi.fn(() => new DOMRect(12, 12, 1416, 846));

    fireEvent.click(screen.getByRole('button', { name: 'Maximizar Perfil' }));

    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.maximized).toBe(true);
    expect(animate).not.toHaveBeenCalled();
    nextFrame?.(0);
    expect(profile).toHaveAttribute('data-window-geometry-transition', 'true');
    expect(animate).toHaveBeenCalledOnce();

    await act(async () => {
      finishers[0]?.();
      await Promise.resolve();
    });
    expect(profile).not.toHaveAttribute('data-window-geometry-transition');
  });

  it('maximizes immediately without FLIP decoration under reduced motion', () => {
    const { animate } = installControlledAnimations();
    document.documentElement.dataset.motion = 'reduced';
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Maximizar Perfil' }));

    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.maximized).toBe(true);
    expect(animate).not.toHaveBeenCalled();
  });

  it('keeps Perfil open when Dock activation supersedes a pending minimize', async () => {
    const { finishers } = installControlledAnimations();
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir Perfil' }));
    await act(async () => {
      finishers[0]?.();
      await Promise.resolve();
    });

    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.minimized).toBe(false);
  });

  it('does not let a pending minimize alter a newly reset desktop', async () => {
    const { finishers } = installControlledAnimations();
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));
    fireEvent.click(screen.getByRole('button', { name: 'Archivo' }));
    fireEvent.click(within(screen.getByRole('menu', { name: 'Archivo' })).getByRole('menuitem', { name: 'Restablecer escritorio' }));
    await act(async () => {
      finishers[0]?.();
      await Promise.resolve();
    });

    expect(screen.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.minimized).toBe(false);
  });

  it('minimizes immediately without animation when JMDCore reduced motion is active', () => {
    const { animate } = installControlledAnimations();
    document.documentElement.dataset.motion = 'reduced';
    render(<DesktopShell />);

    fireEvent.click(screen.getByRole('button', { name: 'Minimizar Perfil' }));

    expect(screen.queryByRole('dialog', { name: 'Perfil' })).not.toBeInTheDocument();
    expect(animate).not.toHaveBeenCalled();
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

  it('uses the Execution Core symbol while JMDCore OS starts', () => {
    setMediaPreference(false);

    const { container } = render(<PortfolioShell />);

    expect(screen.getByText('Iniciando JMDCore OS')).toBeInTheDocument();
    expect(container.querySelector('.boot-screen [data-brand-mark="symbol"]')).toBeInTheDocument();
    expect(container.querySelector('.boot-screen__mark')).not.toHaveTextContent('JM');
  });
});
