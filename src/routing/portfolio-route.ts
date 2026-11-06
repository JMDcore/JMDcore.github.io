import { APP_REGISTRY, type AppId } from '../apps/registry';
import { portfolioContent } from '../content/portfolio';

export type PortfolioRoute =
  | { kind: 'home' }
  | { kind: 'app'; appId: AppId }
  | { kind: 'project'; projectId: string };

export function parsePortfolioHash(hash: string): PortfolioRoute {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);

  if (
    parts.length === 2 &&
    parts[0] === 'app' &&
    Object.hasOwn(APP_REGISTRY, parts[1])
  ) {
    return { kind: 'app', appId: parts[1] as AppId };
  }

  if (
    parts.length === 2 &&
    parts[0] === 'projects' &&
    portfolioContent.projects.some(({ id }) => id === parts[1])
  ) {
    return { kind: 'project', projectId: parts[1] };
  }

  return { kind: 'home' };
}

export function formatPortfolioHash(route: PortfolioRoute) {
  switch (route.kind) {
    case 'home':
      return '#/';
    case 'app':
      return `#/app/${route.appId}`;
    case 'project':
      return `#/projects/${encodeURIComponent(route.projectId)}`;
  }
}

export function navigateToRoute(
  route: PortfolioRoute,
  mode: 'push' | 'replace' = 'push',
) {
  const nextHash = formatPortfolioHash(route);
  if (window.location.hash === nextHash) {
    return;
  }

  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
  window.history[mode === 'replace' ? 'replaceState' : 'pushState'](
    null,
    '',
    nextUrl,
  );
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
