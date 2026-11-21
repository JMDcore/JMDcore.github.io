import type { PortfolioContent } from './types';
import changeLensImage from '../assets/projects/changelens-change-diff.png';
import clientFlowImage from '../assets/projects/clientflow-pipeline.png';
import googleGenerativeAiBadge from '../assets/credentials/google-generative-ai-intro.png';
import hookShieldImage from '../assets/projects/hookshield-delivery-inspector.png';
import spoofScopeImage from '../assets/projects/spoofscope-domain-workspace.png';
import cvContent from './cv.json';

export const portfolioContent: PortfolioContent = {
  locale: 'es',
  profile: {
    name: 'José Miguel Díaz',
    role: 'Ingeniería Informática · IA aplicada · Automatización',
    headline:
      'IA aplicada, automatización y software para convertir problemas en sistemas útiles.',
    summary:
      'Perfil orientado al desarrollo de productos y herramientas que combinan software, inteligencia artificial y automatización. El objetivo: reducir trabajo manual, conectar sistemas y transformar procesos complejos en soluciones claras, funcionales y comprobables.',
    quote:
      'Entender qué merece la pena construir. Aprender lo necesario para construirlo bien.',
    currentStatus:
      'Fase final del Grado en Ingeniería Informática. Disponible para oportunidades junior, prácticas y colaboraciones relacionadas con desarrollo de software, IA aplicada y automatización.',
    university: 'Universidad de La Laguna',
    focus: [
      'IA aplicada al desarrollo de software',
      'Automatización de procesos y tareas repetitivas',
      'Desarrollo de productos digitales completos',
      'Infraestructura, despliegue y herramientas self-hosted',
      'Calidad, pruebas y mejora continua',
    ],
  },
  projects: [
    {
      id: 'spoofscope',
      name: 'SpoofScope',
      category: 'Ciberseguridad · Inteligencia defensiva',
      status: 'Open source · Self-hosted',
      summary:
        'Plataforma defensiva self-hosted para registrar la exposición pública de dominios, descubrir registros similares y conservar evidencia explicable para su revisión.',
      problem:
        'La superficie pública de un dominio cambia con el tiempo y las señales de suplantación suelen quedar repartidas entre DNS, TLS, páginas web y registros relacionados.',
      solution:
        'Monitorización de activos públicos, detección de typosquatting y señales de suplantación con snapshots inmutables e historial de cambios.',
      engineering:
        'React y TypeScript sobre Nginx, FastAPI, PostgreSQL, Redis/RQ y APScheduler, desplegados con Docker Compose.',
      evidence: [
        'Colección pasiva y acotada con controles SSRF',
        'Puntuación explicable y snapshots inmutables',
        'Pruebas unitarias, de integración, navegador y Docker E2E',
      ],
      image: spoofScopeImage,
      imageAlt: 'Centro de operaciones defensivas de SpoofScope',
      identity: {
        label: 'INTELIGENCIA DE DOMINIO',
        description: 'Superficie observada. Señales explicables. Evidencia preservada.',
        frameLabel: 'SUPERFICIE / SNAPSHOT ACTIVO',
        signals: ['DNS + TLS', 'TYPOSQUATTING', 'HISTORIAL INMUTABLE'],
      },
      stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis/RQ', 'Playwright', 'Docker'],
      repositoryUrl: 'https://github.com/JMDcore/SpoofScope',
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
        'Verificación de firmas y frescura, protección frente a duplicados y replay, y auditoría de cada decisión de seguridad.',
      engineering:
        'Next.js y Fastify con SQLite, HMAC-SHA256, cifrado AES-256-GCM y un simulador determinista de proveedores.',
      evidence: [
        'Protocolos GitHub, Stripe y HMAC genérico',
        'Rotación de secretos y evidencia append-only',
        'Pruebas de firma, replay, límites, acceso y accesibilidad',
      ],
      image: hookShieldImage,
      imageAlt: 'Inspector de entregas de HookShield',
      identity: {
        label: 'LÍMITE DE CONFIANZA',
        description: 'Cada entrega se verifica antes de convertirse en una acción.',
        frameLabel: 'ENTREGA / FIRMA VERIFICADA',
        signals: ['HMAC', 'REPLAY', 'AUDITORÍA'],
      },
      stack: ['Next.js', 'Fastify', 'TypeScript', 'SQLite', 'HMAC', 'AES-GCM', 'Docker'],
      repositoryUrl: 'https://github.com/JMDcore/JMD-HookShield',
    },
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
      engineering:
        'Next.js 16 y React 19 con dominio tipado, estado Zustand y reglas de negocio desacopladas de la interfaz.',
      evidence: [
        'Demo local y restaurable sin registro',
        'Kanban, búsqueda global y exportación CSV',
        'Vitest, Playwright, integración continua y análisis CodeQL',
      ],
      image: clientFlowImage,
      imageAlt: 'Pipeline comercial de ClientFlow',
      identity: {
        label: 'OPERACIONES COMERCIALES',
        description: 'Clientes, oportunidades y próximas acciones en un único flujo.',
        frameLabel: 'PIPELINE / OPORTUNIDADES ACTIVAS',
        signals: ['KANBAN', 'FORECAST', 'DEMO LOCAL'],
      },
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
      engineering:
        'Next.js y Fastify con PostgreSQL, Redis/BullMQ, almacenamiento S3 privado y workers Crawlee/Playwright aislados del API.',
      evidence: [
        'Extracción estática y con navegador en workers separados',
        'Historial, diferencias de campos, capturas y exportaciones',
        'Política de objetivos públicos, validación SSRF y webhooks firmados',
      ],
      image: changeLensImage,
      imageAlt: 'Comparación de cambios detectados por ChangeLens',
      identity: {
        label: 'OBSERVACIÓN DE CAMBIOS',
        description: 'Capturar, comparar y explicar qué cambió en una fuente web.',
        frameLabel: 'CAMBIOS / DIFERENCIA DE CAMPOS',
        signals: ['EXTRACCIÓN', 'DIFF', 'EVIDENCIA'],
      },
      stack: ['Next.js', 'TypeScript', 'Crawlee', 'Playwright', 'PostgreSQL', 'Redis', 'BullMQ'],
      repositoryUrl: 'https://github.com/JMDcore/JMD-ChangeLens',
    },
  ],
  credentials: [
    {
      id: 'google-generative-ai-intro',
      title: 'Introducción a la IA generativa',
      issuer: 'Google Skills',
      area: 'IA generativa',
      status: 'Verificada',
      description:
        'Fundamentos de inteligencia artificial generativa, modelos y aplicaciones prácticas.',
      completedAt: '14 jul 2026',
      image: googleGenerativeAiBadge,
      imageAlt: 'Distintivo de Introducción a la IA generativa de Google Skills',
      verificationUrl:
        'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/25527144',
    },
  ],
  timeline: [
    {
      id: 'computer-engineering-degree',
      date: 'Actualidad',
      sortOrder: 20261115,
      title: 'Grado en Ingeniería Informática',
      description: 'Universidad de La Laguna · fase final de la carrera.',
      evidence: 'Universidad de La Laguna · en curso',
      kind: 'education',
    },
    {
      id: 'spoofscope',
      date: '27 sep 2026',
      sortOrder: 20260927,
      title: 'SpoofScope · proyecto principal',
      description:
        'Inteligencia defensiva para observar la exposición pública de dominios y conservar evidencia explicable.',
      evidence: 'Repositorio público · GitHub',
      kind: 'project',
      projectId: 'spoofscope',
    },
    {
      id: 'hookshield',
      date: '15 jul 2026',
      sortOrder: 20260715.3,
      title: 'HookShield · seguridad de webhooks',
      description:
        'Verificación de firmas, protección frente a replay y trazabilidad para entregas de webhooks.',
      evidence: 'Repositorio público · GitHub',
      kind: 'project',
      projectId: 'hookshield',
    },
    {
      id: 'clientflow',
      date: '15 jul 2026',
      sortOrder: 20260715.1,
      title: 'ClientFlow · producto web',
      description:
        'CRM ligero para convertir clientes, oportunidades y próximas acciones en un flujo de trabajo claro.',
      evidence: 'Repositorio público · GitHub',
      kind: 'project',
      projectId: 'clientflow',
    },
    {
      id: 'changelens',
      date: '15 jul 2026',
      sortOrder: 20260715.2,
      title: 'ChangeLens · observabilidad web',
      description:
        'Extracción programada, historial y comparación visual para explicar cambios en fuentes web.',
      evidence: 'Repositorio público · GitHub',
      kind: 'project',
      projectId: 'changelens',
    },
    {
      id: 'google-generative-ai-intro',
      date: '14 jul 2026',
      sortOrder: 20260714,
      title: 'Introducción a la IA generativa',
      description: 'Credencial verificada de Google Skills.',
      evidence: 'Google Skills · verificación pública',
      kind: 'credential',
      verificationUrl:
        'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/25527144',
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
  cv: cvContent,
};
