import { act, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioRouter, usePortfolioRoute } from './PortfolioRouter';
import {
  formatPortfolioHash,
  navigateToRoute,
  parsePortfolioHash,
} from './portfolio-route';
import { useWindowStore } from '../window-manager/store';

function RouteProbe() {
  const route = usePortfolioRoute();
  return createElement('output', { 'aria-label': 'Ruta activa' }, JSON.stringify(route));
}

describe('portfolio routes', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '#/');
    act(() => {
      useWindowStore.getState().resetDesktop({ width: 1440, height: 870 });
    });
  });

  it('parses valid app and project deep links and rejects unknown projects', () => {
    expect(parsePortfolioHash('#/app/profile')).toEqual({
      kind: 'app',
      appId: 'profile',
    });
    expect(parsePortfolioHash('#/projects/clientflow')).toEqual({
      kind: 'project',
      projectId: 'clientflow',
    });
    expect(parsePortfolioHash('#/projects/unknown')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/agent-office')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/monitor')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/finder')).toEqual({ kind: 'app', appId: 'finder' });
    expect(parsePortfolioHash('#/app/timeline')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/cv')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/constructor')).toEqual({ kind: 'home' });
    expect(parsePortfolioHash('#/app/__proto__')).toEqual({ kind: 'home' });
  });

  it('formats every public route using static-host-safe hashes', () => {
    expect(formatPortfolioHash({ kind: 'home' })).toBe('#/');
    expect(formatPortfolioHash({ kind: 'app', appId: 'academy' })).toBe(
      '#/app/academy',
    );
    expect(
      formatPortfolioHash({ kind: 'project', projectId: 'changelens' }),
    ).toBe('#/projects/changelens');
  });

  it('reacts to history navigation without inserting duplicate entries', () => {
    const pushState = vi.spyOn(window.history, 'pushState');
    render(createElement(PortfolioRouter, null, createElement(RouteProbe)));

    act(() => {
      window.history.replaceState(null, '', '#/app/academy');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(screen.getByLabelText('Ruta activa')).toHaveTextContent(
      '"kind":"app","appId":"academy"',
    );
    expect(useWindowStore.getState().windows.some(({ appId }) => appId === 'academy')).toBe(
      true,
    );
    expect(pushState).not.toHaveBeenCalled();

    navigateToRoute({ kind: 'app', appId: 'academy' });
    expect(pushState).not.toHaveBeenCalled();
  });

  it('restores the home presentation when browser navigation returns home', () => {
    render(createElement(PortfolioRouter, null, createElement(RouteProbe)));
    act(() => {
      window.location.hash = '#/app/terminal';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(useWindowStore.getState().focusedWindowId).toBe('window-terminal');

    act(() => {
      window.location.hash = '#/';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(useWindowStore.getState().focusedWindowId).toBe('window-profile');
  });
});
