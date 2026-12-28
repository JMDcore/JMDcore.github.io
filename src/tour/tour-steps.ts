import { portfolioContent } from '../content/portfolio';
import type { AppId } from '../apps/registry';
import type { PortfolioRoute } from '../routing/portfolio-route';

export interface TourStep {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  appId?: AppId;
  route?: PortfolioRoute;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    eyebrow: 'JMDCORE OS · VISITA GUIADA',
    title: 'Un portfolio que se explora.',
    description:
      'En lugar de una página convencional, este escritorio organiza perfil, proyectos y formación como aplicaciones conectadas.',
  },
  {
    id: 'profile',
    eyebrow: '01 · PERFIL',
    title: 'Ingeniería conectada a producto.',
    description:
      'Una síntesis de formación, áreas de interés y capacidades, respaldada únicamente por información verificable del portfolio.',
    appId: 'profile',
    route: { kind: 'app', appId: 'profile' },
  },
  {
    id: 'projects',
    eyebrow: '02 · PROYECTOS',
    title: `El proyecto principal es ${portfolioContent.projects[0].name}.`,
    description:
      'Abre el simulador y cambia el umbral de la alarma de un depósito. En la ficha puedes consultar el código y las pruebas con ESP32.',
    appId: 'projects',
    route: { kind: 'project', projectId: portfolioContent.projects[0].id },
  },
  {
    id: 'academy',
    eyebrow: '03 · FORMACIÓN',
    title: 'Aprender, aplicar y poder demostrarlo.',
    description:
      'Academy reúne la formación académica y únicamente las credenciales que disponen de una fuente pública de verificación.',
    appId: 'academy',
    route: { kind: 'app', appId: 'academy' },
  },
  {
    id: 'contact',
    eyebrow: '04 · CONTACTO',
    title: 'El siguiente paso puede empezar aquí.',
    description:
      'El escritorio queda abierto para que sigas explorando. Si quieres hablar de una oportunidad o colaboración, el contacto es directo.',
    appId: 'contact',
    route: { kind: 'app', appId: 'contact' },
  },
];
