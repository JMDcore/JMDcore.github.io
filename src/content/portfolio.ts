import type { PortfolioContent } from './types';

export const portfolioContent: PortfolioContent = {
  locale: 'es',
  profile: {
    name: 'José Miguel Díaz',
    role: 'Ingeniería informática',
    headline: 'Investigar el problema. Construir el producto completo.',
    summary:
      'Estudiante en la fase final del Grado en Ingeniería Informática en la Universidad de La Laguna, con foco en desarrollo de software, IA aplicada y automatización.',
    quote:
      'Entender qué merece la pena construir. Aprender lo necesario para construirlo bien.',
    currentStatus:
      'Disponible para oportunidades junior, prácticas y colaboraciones relacionadas con producto, automatización, IA aplicada o desarrollo de software.',
    university: 'Universidad de La Laguna',
    focus: ['Software', 'IA aplicada', 'Automatización'],
  },
  projects: [
    {
      id: 'clientflow',
      name: 'ClientFlow',
      category: 'CRM · Producto web',
      status: 'MVP funcional',
      summary:
        'CRM ligero para organizar clientes, oportunidades, tareas y próximas acciones sin la complejidad de una suite empresarial.',
      problem:
        'Centralizar el seguimiento comercial de profesionales y pequeños negocios sin añadir la fricción de una suite empresarial.',
      solution:
        'Dashboard accionable, previsión ponderada, Kanban, búsqueda global, exportación CSV y una demo sin registro.',
      stack: ['Next.js', 'TypeScript', 'Zustand', 'Zod', 'Vitest', 'Playwright'],
      repositoryUrl: 'https://github.com/JMDcore/JMD-ClientFlow',
    },
    {
      id: 'changelens',
      name: 'ChangeLens',
      category: 'Automatización · Observabilidad',
      status: 'Proyecto activo',
      summary:
        'Plataforma visual para extraer datos, programar monitores y detectar cambios en páginas web de forma segura.',
      problem:
        'Revisar manualmente fuentes web hace difícil detectar cambios relevantes y conservar evidencia de lo ocurrido.',
      solution:
        'Monitores programados, extracción controlada, historial de cambios y una interfaz visual para revisar diferencias.',
      stack: ['Next.js', 'TypeScript', 'Crawlee', 'Playwright', 'PostgreSQL', 'Redis', 'BullMQ'],
    },
    {
      id: 'hookshield',
      name: 'HookShield',
      category: 'Seguridad · Developer tooling',
      status: 'Proyecto técnico',
      summary:
        'Herramienta para recibir, inspeccionar y proteger entregas de webhooks con controles de seguridad y trazabilidad.',
      problem:
        'Depurar integraciones de webhooks es difícil cuando faltan visibilidad, verificación y un historial seguro de entregas.',
      solution:
        'Inspección de entregas, verificación de firmas y almacenamiento protegido para analizar integraciones sin exponer secretos.',
      stack: ['TypeScript', 'SQLite', 'HMAC', 'AES-GCM', 'Docker'],
    },
  ],
  credentials: [
    {
      id: 'google-generative-ai-intro',
      title: 'Introducción a la IA generativa',
      issuer: 'Google Skills',
      area: 'IA generativa',
      status: 'Verificada',
      verificationUrl:
        'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/25527144',
    },
  ],
  timeline: [
    {
      id: 'computer-engineering-degree',
      date: 'Actualidad',
      sortOrder: 202611,
      title: 'Grado en Ingeniería Informática',
      description: 'Universidad de La Laguna · fase final de la carrera.',
      kind: 'education',
    },
    {
      id: 'google-generative-ai-intro',
      date: '2026',
      sortOrder: 202610,
      title: 'Introducción a la IA generativa',
      description: 'Credencial verificada de Google Skills.',
      kind: 'credential',
    },
  ],
  capabilities: [
    {
      id: 'product-development',
      title: 'Desarrollo de producto',
      description:
        'Flujos completos, modelos de dominio, interfaces responsive y decisiones de alcance documentadas.',
      technologies: ['TypeScript', 'React', 'Next.js', 'Zod', 'Zustand'],
    },
    {
      id: 'automation',
      title: 'Automatización',
      description:
        'Trabajos programados, colas, reintentos, extracción con navegador y webhooks firmados.',
      technologies: ['BullMQ', 'Redis', 'Crawlee', 'Playwright'],
    },
    {
      id: 'infrastructure-security',
      title: 'Infraestructura y seguridad',
      description:
        'Contenedores, health checks, almacenamiento privado y controles sobre entradas no confiables.',
      technologies: ['Docker Compose', 'S3', 'SSRF policy', 'HMAC', 'AES-GCM'],
    },
    {
      id: 'quality',
      title: 'Calidad',
      description:
        'Pruebas unitarias, integración, navegador y accesibilidad conectadas a integración continua.',
      technologies: ['Vitest', 'Playwright', 'axe', 'GitHub Actions', 'CodeQL'],
    },
  ],
  contact: {
    email: 'jmdcore.dev@gmail.com',
    github: 'https://github.com/JMDcore',
    linkedin: 'https://www.linkedin.com/in/jmdcore/',
  },
  cv: {
    available: false,
  },
};
