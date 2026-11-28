import { APP_REGISTRY, type AppId } from '../registry';
import { portfolioContent } from '../../content/portfolio';
import type { PortfolioRoute } from '../../routing/portfolio-route';

export interface TerminalCommandContext {
  now: number;
  sessionStartedAt: number;
  openApp(appId: AppId): void;
  navigate(route: PortfolioRoute): void;
}

export interface TerminalResult {
  lines: string[];
  clear?: boolean;
}

type StaticCommand = (context: TerminalCommandContext) => TerminalResult;

const commands: Record<string, StaticCommand> = {
  help: () => ({
    lines: [
      'Comandos disponibles:',
      'help · whoami · ls · open <app> · projects · skills',
      'education · contact · appearance · uptime · clear',
    ],
  }),
  whoami: () => ({
    lines: [
      `${portfolioContent.profile.name} — ${portfolioContent.profile.role}`,
      portfolioContent.profile.headline,
    ],
  }),
  ls: () => ({
    lines: ['profile/', 'projects/', 'finder/', 'academy/', 'terminal/', 'contact/', 'settings/'],
  }),
  projects: () => ({
    lines: portfolioContent.projects.map(
      ({ name, category, status }) => `${name} — ${category} · ${status}`,
    ),
  }),
  skills: () => ({
    lines: portfolioContent.capabilities.map(
      ({ title, technologies }) => `${title}: ${technologies.join(', ')}`,
    ),
  }),
  education: () => ({
    lines: [...portfolioContent.timeline]
      .sort((left, right) => right.sortOrder - left.sortOrder)
      .map(({ date, title, description }) => `${date} — ${title} · ${description}`),
  }),
  contact: () => ({
    lines: [
      portfolioContent.contact.email,
      portfolioContent.contact.github,
      portfolioContent.contact.linkedin,
    ],
  }),
  appearance: () => ({
    lines: ['Crystal Day · cristal luminoso, azul atlántico y movimiento respetuoso.'],
  }),
  clear: () => ({ lines: [], clear: true }),
  uptime: ({ now, sessionStartedAt }) => {
    const minutes = Math.max(0, Math.floor((now - sessionStartedAt) / 60_000));
    return { lines: [`Sesión local activa: ${minutes} min`] };
  },
};

export function executeTerminalCommand(
  input: string,
  context: TerminalCommandContext,
): TerminalResult {
  const normalized = input.trim().toLocaleLowerCase('es');
  const [command, ...arguments_] = normalized.split(/\s+/);

  if (command === 'open' && arguments_.length === 1) {
    const appId = arguments_[0] as AppId;
    if (Object.hasOwn(APP_REGISTRY, appId)) {
      context.openApp(appId);
      context.navigate({ kind: 'app', appId });
      return { lines: [`Abriendo ${APP_REGISTRY[appId].label}…`] };
    }
  }

  const handler = Object.hasOwn(commands, normalized) ? commands[normalized] : undefined;
  if (handler) return handler(context);

  return {
    lines: [`Comando no reconocido: ${input.trim() || '(vacío)'}`, 'Escribe “help” para ver las opciones seguras.'],
  };
}
