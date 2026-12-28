import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioRouter } from '../routing/PortfolioRouter';
import { useWindowStore } from '../window-manager/store';
import { GuidedTour } from './GuidedTour';

describe('GuidedTour', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '#/');
    act(() => useWindowStore.getState().resetDesktop({ width: 1440, height: 870 }));
  });

  it('uses real routes and windows while the visitor advances', () => {
    const trigger = document.createElement('button');
    document.body.append(trigger);
    const returnFocusRef = createRef<HTMLElement>();
    returnFocusRef.current = trigger;

    render(
      <PortfolioRouter>
        <GuidedTour open onClose={vi.fn()} returnFocusRef={returnFocusRef} />
      </PortfolioRouter>,
    );

    expect(screen.getByRole('dialog', { name: 'Descubrir JMDCore' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Un portfolio que se explora.' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByRole('heading', { name: 'Ingeniería conectada a producto.' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/app/profile');
    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.id)
      .toBe(useWindowStore.getState().focusedWindowId);

    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByRole('heading', { name: 'El proyecto principal es EdgeOS Studio.' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/projects/edgeos-studio');
    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'projects')?.id)
      .toBe(useWindowStore.getState().focusedWindowId);
  });

  it('closes with Escape, restores focus and resets when reopened', async () => {
    const trigger = document.createElement('button');
    document.body.append(trigger);
    trigger.focus();
    const returnFocusRef = createRef<HTMLElement>();
    returnFocusRef.current = trigger;
    const onClose = vi.fn();
    const { rerender } = render(
      <PortfolioRouter>
        <GuidedTour open onClose={onClose} returnFocusRef={returnFocusRef} />
      </PortfolioRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    fireEvent.keyDown(window, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledOnce();
    await waitFor(() => expect(trigger).toHaveFocus());

    rerender(
      <PortfolioRouter>
        <GuidedTour open={false} onClose={onClose} returnFocusRef={returnFocusRef} />
      </PortfolioRouter>,
    );
    rerender(
      <PortfolioRouter>
        <GuidedTour open onClose={onClose} returnFocusRef={returnFocusRef} />
      </PortfolioRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Un portfolio que se explora.' })).toBeInTheDocument();
  });

  it('finishes with the verified direct contact action', () => {
    render(
      <PortfolioRouter>
        <GuidedTour open onClose={vi.fn()} returnFocusRef={createRef<HTMLElement>()} />
      </PortfolioRouter>,
    );

    for (let step = 0; step < 4; step += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    }

    expect(screen.getByRole('heading', { name: 'El siguiente paso puede empezar aquí.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Escribir a José Miguel' })).toHaveAttribute(
      'href',
      'mailto:jmdcore.dev@gmail.com',
    );
  });

  it('keeps keyboard focus inside the modal dialog', () => {
    render(
      <PortfolioRouter>
        <GuidedTour open onClose={vi.fn()} returnFocusRef={createRef<HTMLElement>()} />
      </PortfolioRouter>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Descubrir JMDCore' });
    const close = screen.getByRole('button', { name: 'Cerrar visita' });
    const next = screen.getByRole('button', { name: 'Siguiente' });

    next.focus();
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(close).toHaveFocus();

    close.focus();
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true });
    expect(next).toHaveFocus();
  });
});
