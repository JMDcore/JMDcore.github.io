import type { PortfolioContent } from './types';
import changeLensImage from '../assets/projects/changelens-change-diff.png';
import clientFlowImage from '../assets/projects/clientflow-pipeline.png';
import shiftImage from '../assets/projects/shift-noche.svg';
import edgeOSImage from '../assets/projects/edgeos-studio.png';
import hookShieldImage from '../assets/projects/hookshield-delivery-inspector.png';
import ownInstallerImage from '../assets/projects/own-installer-editor.png';
import spoofScopeImage from '../assets/projects/spoofscope-domain-workspace.png';
import cvContent from './cv.json';
import { academyCredentials } from './credentials';

export const portfolioContent: PortfolioContent = {
  locale: 'es',
  profile: {
    name: 'José Miguel Díaz',
    role: 'Ingeniería Informática · IA aplicada · Automatización',
    headline: 'Software, automatización e IA aplicada.',
    summary: 'Desarrollo de productos y herramientas con software, IA y automatización.',
    currentStatus: 'Fase final del Grado en Ingeniería Informática.',
    university: 'Universidad de La Laguna',
    focus: [
      'IA aplicada',
      'Automatización',
      'Producto digital',
      'Infraestructura y self-hosting',
      'Pruebas y calidad',
    ],
  },
  projects: [
    {
      id: 'shift',
      name: 'Shift',
      category: 'Planificación de turnos',
      status: 'Demo · Código privado',
      summary:
        'Cubre una baja de última hora en el Hotel Nácar. Compara dos relevos y conserva las otras 34 plazas del cuadrante.',
      problem:
        'Lucía no puede cubrir la noche del sábado. ¿Quién puede sustituirla sin incumplir el descanso ni cambiar los demás turnos?',
      solution:
        'El responsable compara las horas y las noches seguidas de cada candidato. El equipo conserva su calendario hasta que se publica la nueva versión.',
      engineering:
        'El motor contrasta cada relevo con las competencias, los contratos y la disponibilidad. El servidor valida el borrador y guarda cada publicación en PostgreSQL.',
      evidence: [
        'Comparación de candidatos con motivos de descarte',
        'Historial de versiones y cambios de titular',
        'Agenda personal e intercambios con aprobación',
      ],
      image: shiftImage,
      imageAlt: 'El Hotel Nácar frente al mar bajo la luna de Tenerife',
      identity: {
        label: 'HOTEL NÁCAR',
        frameLabel: 'Sábado 6 de febrero',
        signals: ['Saúl Díaz', 'Ana Pérez', 'Turno de noche'],
      },
      stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Playwright'],
      demoUrl: '/shift/',
      caseStudyUrl: '/shift/#caso',
    },
    {
      id: 'edgeos-studio',
      name: 'EdgeOS Studio',
      category: 'Sistemas embebidos · ESP32',
      status: 'Demo interactiva',
      summary:
        'Diseña automatizaciones para ESP32 con un editor visual. Prueba la alarma de un depósito en tu navegador, sin conectar una placa.',
      problem:
        'Una alarma mal calibrada puede pasar inadvertida si solo se comprueba la salida analógica del sensor.',
      solution:
        'El editor conecta sensores, condiciones y salidas. El simulador reproduce lecturas y comprueba tanto la señal como el aviso esperado.',
      engineering:
        'El simulador en TypeScript y el firmware en C++ interpretan el mismo flujo JSON. La versión de escritorio permite desplegarlo en QEMU.',
      evidence: [
        '31 comprobaciones en cinco escenarios de simulación',
        'Diez pruebas de paridad entre TypeScript y C++',
        'Firmware para ESP32 y ESP32-S3 ejecutado en QEMU',
      ],
      image: edgeOSImage,
      imageAlt: 'Señales del sensor y de la salida de Estación de nivel en EdgeOS Studio',
      identity: {
        label: 'SIMULADOR PARA ESP32',
        frameLabel: 'Estación de nivel',
        signals: ['Lectura ADC', 'Umbral', 'Salida DAC'],
      },
      stack: ['React', 'TypeScript', 'Electron', 'C++', 'ESP-IDF', 'QEMU'],
      repositoryUrl: 'https://github.com/JMDcore/esp32-edgeos-studio',
      demoUrl: '/edgeos/',
    },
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
        label: 'DOMINIOS Y SUPLANTACIÓN',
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
        label: 'SEGURIDAD DE WEBHOOKS',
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
        label: 'CRM Y PIPELINE',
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
        label: 'CAMBIOS WEB',
        frameLabel: 'CAMBIOS / DIFERENCIA DE CAMPOS',
        signals: ['EXTRACCIÓN', 'DIFF', 'EVIDENCIA'],
      },
      stack: ['Next.js', 'TypeScript', 'Crawlee', 'Playwright', 'PostgreSQL', 'Redis', 'BullMQ'],
      repositoryUrl: 'https://github.com/JMDcore/JMD-ChangeLens',
    },
    {
      id: 'own-installer',
      name: 'Own-Installer',
      category: 'Windows · Herramientas de escritorio',
      status: 'Open source · Windows',
      summary:
        'Editor de escritorio para definir instalaciones mediante recetas JSON y generar un Setup.exe con Inno Setup.',
      problem:
        'Distribuir una aplicación en Windows suele exigir repetir descargas, scripts y ajustes manuales en cada equipo.',
      solution:
        'Un editor visual y bilingüe para ordenar los pasos, revisar scripts, elegir la apariencia y compilar un único instalador.',
      engineering:
        'Aplicación C# sobre .NET Framework 4.8, integrada con Inno Setup y PowerShell para producir instaladores verificables.',
      evidence: [
        'Descargas HTTPS con comprobación SHA-256 obligatoria',
        'Recibo de instalación y control explícito de privilegios',
        'Pruebas que construyen y ejecutan instaladores reales',
      ],
      image: ownInstallerImage,
      imageAlt: 'Editor de recetas de Own-Installer',
      identity: {
        label: 'RECETAS Y SETUP.EXE',
        frameLabel: 'RECETA / CONSTRUCTOR DE INSTALADORES',
        signals: ['RECETA JSON', 'COMPILACIÓN', 'SETUP.EXE'],
      },
      stack: ['C#', '.NET Framework 4.8', 'Inno Setup', 'PowerShell', 'JSON', 'GitHub Actions'],
      repositoryUrl: 'https://github.com/JMDcore/Own-Installer',
    },
  ],
  credentials: academyCredentials,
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
      id: 'shift',
      date: 'Dic 2026',
      sortOrder: 20261228.1,
      title: 'Shift · planificación de turnos',
      description: 'Planificación semanal con relevos, control de descansos y publicación de versiones.',
      evidence: 'Demo interactiva y caso de estudio',
      kind: 'project',
      projectId: 'shift',
    },
    {
      id: 'edgeos-studio',
      date: 'Dic 2026',
      sortOrder: 20261228,
      title: 'EdgeOS Studio · automatización para ESP32',
      description: 'Editor de flujos y simulador de sensores con firmware probado en QEMU.',
      evidence: 'Simulador interactivo y código en GitHub',
      kind: 'project',
      projectId: 'edgeos-studio',
    },
    {
      id: 'spoofscope',
      date: '27 sep 2026',
      sortOrder: 20260927,
      title: 'SpoofScope · inteligencia defensiva',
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
      id: 'own-installer',
      date: '12 dic 2026',
      sortOrder: 20261212,
      title: 'Own-Installer · instaladores para Windows',
      description:
        'Editor de recetas JSON para construir instaladores ejecutables con Inno Setup.',
      evidence: 'Repositorio público · GitHub',
      kind: 'project',
      projectId: 'own-installer',
    },
    {
      id: 'google-large-language-models',
      date: '30 nov 2026',
      sortOrder: 20261130,
      title: 'Introduction to Large Language Models',
      description: 'Credencial verificada de Google Skills sobre modelos de lenguaje grandes.',
      evidence: 'Google Skills · verificación pública',
      kind: 'credential',
      verificationUrl:
        'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/30030278',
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
