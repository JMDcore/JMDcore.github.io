import googleGenerativeAiBadge from '../assets/credentials/google-generative-ai-intro.png';
import googleLargeLanguageModelsBadge from '../assets/credentials/google-large-language-models.png';
import type { Credential } from './types';

export const academyCredentials: Credential[] = [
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
  {
    id: 'google-large-language-models',
    title: 'Introduction to Large Language Models',
    issuer: 'Google Skills',
    area: 'Modelos de lenguaje',
    status: 'Verificada',
    description:
      'Fundamentos de los modelos de lenguaje grandes, sus casos de uso y técnicas de ajuste de prompts.',
    completedAt: '30 nov 2026',
    image: googleLargeLanguageModelsBadge,
    imageAlt: 'Distintivo de Introduction to Large Language Models de Google Skills',
    verificationUrl:
      'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/30030278',
  },
];
