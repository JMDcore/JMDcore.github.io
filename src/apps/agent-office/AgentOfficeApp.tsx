import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

type MissionId = 'product' | 'security' | 'automation';
type AgentId = 'chatgpt' | 'codex' | 'claude' | 'deepseek' | 'gemini' | 'perplexity' | 'copilot';

interface Agent {
  id: AgentId;
  name: string;
  role: string;
  shortRole: string;
  accent: string;
  idle: string;
}

interface MissionPhase {
  label: string;
  event: string;
  active: AgentId[];
  activity: Partial<Record<AgentId, string>>;
}

interface Mission {
  id: MissionId;
  label: string;
  title: string;
  brief: string;
  phases: MissionPhase[];
}

const agents: Agent[] = [
  { id: 'chatgpt', name: 'ChatGPT', role: 'Coordinación', shortRole: 'ORQUESTACIÓN', accent: '#57b995', idle: 'Mantiene la misión y sus dependencias bajo control.' },
  { id: 'codex', name: 'Codex', role: 'Ingeniería', shortRole: 'DESARROLLO', accent: '#b5efce', idle: 'Prepara el entorno de desarrollo y espera la siguiente tarea.' },
  { id: 'claude', name: 'Claude Code', role: 'Arquitectura', shortRole: 'REVISIÓN', accent: '#e99669', idle: 'Revisa la estructura del sistema y sus decisiones técnicas.' },
  { id: 'deepseek', name: 'DeepSeek', role: 'Análisis', shortRole: 'OPTIMIZACIÓN', accent: '#6f8cff', idle: 'Observa rendimiento, contexto y posibles cuellos de botella.' },
  { id: 'gemini', name: 'Gemini', role: 'Multimodal', shortRole: 'CONTEXTO', accent: '#71a4ff', idle: 'Organiza documentos, imágenes y señales de distintas fuentes.' },
  { id: 'perplexity', name: 'Perplexity', role: 'Investigación', shortRole: 'FUENTES', accent: '#31b7b0', idle: 'Mantiene preparada la biblioteca de fuentes verificables.' },
  { id: 'copilot', name: 'GitHub Copilot', role: 'Integración', shortRole: 'ENTREGA', accent: '#9f78e7', idle: 'Vigila el repositorio, las pruebas y la cola de entrega.' },
];

const missions: Mission[] = [
  {
    id: 'product',
    label: 'Construir producto',
    title: 'Producto en construcción',
    brief: 'De una necesidad inicial a una entrega validada.',
    phases: [
      { label: 'Encargo', event: 'La petición entra en la mesa de coordinación.', active: ['chatgpt'], activity: { chatgpt: 'Convierte la petición en un objetivo y reparte el trabajo.' } },
      { label: 'Contexto', event: 'Investigación y referencias avanzan en paralelo.', active: ['gemini', 'perplexity'], activity: { gemini: 'Interpreta documentos e interfaces de referencia.', perplexity: 'Contrasta fuentes y entrega evidencia verificable.' } },
      { label: 'Sistema', event: 'La arquitectura toma forma antes de construir.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Alinea alcance, dependencias y orden de ejecución.', claude: 'Dibuja la arquitectura y detecta riesgos tempranos.' } },
      { label: 'Código', event: 'La implementación entra en el repositorio.', active: ['codex', 'copilot'], activity: { codex: 'Construye la funcionalidad y ejecuta pruebas locales.', copilot: 'Prepara la rama, el seguimiento y la integración.' } },
      { label: 'Mejora', event: 'El sistema se optimiza antes de la revisión.', active: ['codex', 'deepseek'], activity: { codex: 'Aplica los ajustes sobre la implementación.', deepseek: 'Compara alternativas y localiza cuellos de botella.' } },
      { label: 'Entrega', event: 'Revisión, pruebas y resultado final convergen.', active: ['chatgpt', 'claude', 'copilot'], activity: { chatgpt: 'Reúne los artefactos y prepara la entrega.', claude: 'Realiza la revisión técnica final.', copilot: 'Confirma que la integración y las pruebas están en verde.' } },
    ],
  },
  {
    id: 'security',
    label: 'Auditar seguridad',
    title: 'Auditoría defensiva',
    brief: 'Señales, hipótesis, corrección y validación técnica.',
    phases: [
      { label: 'Alcance', event: 'Se delimita la superficie que debe protegerse.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Define el alcance y ordena la investigación.', claude: 'Modela límites de confianza y activos críticos.' } },
      { label: 'Reconocimiento', event: 'Fuentes y artefactos se examinan en paralelo.', active: ['gemini', 'perplexity'], activity: { gemini: 'Inspecciona evidencias visuales y documentación.', perplexity: 'Busca avisos, técnicas y referencias contrastadas.' } },
      { label: 'Análisis', event: 'Las hipótesis se enfrentan a la evidencia.', active: ['deepseek', 'claude'], activity: { deepseek: 'Evalúa patrones y prioriza hallazgos.', claude: 'Comprueba impacto y rutas de explotación plausibles.' } },
      { label: 'Corrección', event: 'El parche se prepara dentro del repositorio.', active: ['codex'], activity: { codex: 'Implementa la corrección y añade la regresión necesaria.' } },
      { label: 'Verificación', event: 'El equipo intenta romper de nuevo el sistema.', active: ['deepseek', 'copilot'], activity: { deepseek: 'Repite el análisis contra la versión corregida.', copilot: 'Ejecuta pruebas y comprueba la integración.' } },
      { label: 'Informe', event: 'Los hallazgos quedan convertidos en acciones claras.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Ordena la evidencia y el resultado final.', claude: 'Cierra la revisión con riesgos y decisiones documentadas.' } },
    ],
  },
  {
    id: 'automation',
    label: 'Automatizar proceso',
    title: 'Flujo autónomo',
    brief: 'Un proceso manual se transforma en un sistema observable.',
    phases: [
      { label: 'Mapa', event: 'El trabajo manual se convierte en un flujo visible.', active: ['chatgpt'], activity: { chatgpt: 'Separa decisiones, entradas y tareas repetitivas.' } },
      { label: 'Conexiones', event: 'Se identifican datos, documentos y herramientas.', active: ['gemini', 'perplexity'], activity: { gemini: 'Clasifica entradas y formatos del proceso.', perplexity: 'Contrasta integraciones y documentación disponible.' } },
      { label: 'Diseño', event: 'El flujo define controles, estados y recuperación.', active: ['claude'], activity: { claude: 'Diseña la secuencia y sus rutas de error.' } },
      { label: 'Construcción', event: 'Los conectores comienzan a intercambiar trabajo.', active: ['codex', 'copilot'], activity: { codex: 'Implementa tareas, colas y condiciones.', copilot: 'Conecta el cambio con el repositorio y su integración.' } },
      { label: 'Optimización', event: 'La automatización elimina esperas y repeticiones.', active: ['deepseek', 'codex'], activity: { deepseek: 'Localiza pasos caros y propone una ruta más eficiente.', codex: 'Aplica las mejoras y conserva la trazabilidad.' } },
      { label: 'Operación', event: 'El flujo queda activo, medible y recuperable.', active: ['chatgpt', 'copilot'], activity: { chatgpt: 'Confirma que el resultado responde al objetivo.', copilot: 'Valida la ejecución completa y deja el flujo operativo.' } },
    ],
  },
];

function PixelAgent({ agent, active, selected, onSelect }: {
  agent: Agent;
  active: boolean;
  selected: boolean;
  onSelect(): void;
}) {
  return (
    <button
      className={`agent-worker agent-worker--${agent.id} ${active ? 'is-working' : ''} ${selected ? 'is-selected' : ''}`}
      style={{ '--agent-accent': agent.accent } as CSSProperties}
      type="button"
      aria-label={`Ver actividad de ${agent.name}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="agent-worker__status" aria-hidden="true"><i /><i /><i /></span>
      <span className="pixel-person" aria-hidden="true">
        <span className="pixel-person__shadow" />
        <span className="pixel-person__hair" />
        <span className="pixel-person__head"><i /><i /></span>
        <span className="pixel-person__body" />
        <span className="pixel-person__arm pixel-person__arm--left" />
        <span className="pixel-person__arm pixel-person__arm--right" />
        <span className="pixel-person__legs" />
      </span>
      <span className="agent-worker__label"><strong>{agent.name}</strong><small>{agent.shortRole}</small></span>
    </button>
  );
}

export function AgentOfficeApp() {
  const reducedMotion = useReducedMotionPreference();
  const [missionId, setMissionId] = useState<MissionId>('product');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>('chatgpt');
  const mission = missions.find(({ id }) => id === missionId) ?? missions[0];
  const phase = mission.phases[phaseIndex] ?? mission.phases[0];
  const selectedAgent = agents.find(({ id }) => id === selectedAgentId) ?? agents[0];
  const selectedActivity = phase.activity[selectedAgent.id] ?? selectedAgent.idle;

  useEffect(() => {
    if (!running || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setPhaseIndex((current) => (current + 1) % mission.phases.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [mission.phases.length, reducedMotion, running]);

  const progress = useMemo(
    () => `${Math.round(((phaseIndex + 1) / mission.phases.length) * 100)}%`,
    [mission.phases.length, phaseIndex],
  );

  function selectMission(nextMission: MissionId) {
    setMissionId(nextMission);
    setPhaseIndex(0);
    setRunning(true);
    setSelectedAgentId('chatgpt');
  }

  return (
    <section
      className={`agent-office ${running ? 'is-running' : 'is-paused'}`}
      aria-label="Oficina de agentes de IA"
      data-mission={mission.id}
      data-phase={phaseIndex}
    >
      <header className="agent-office__header">
        <div>
          <span className="agent-office__live"><i /> SIMULACIÓN EN DIRECTO</span>
          <h1>{mission.title}</h1>
          <p>{mission.brief}</p>
        </div>
        <div className="agent-office__controls">
          <button
            type="button"
            aria-label={running ? 'Pausar simulación' : 'Reanudar simulación'}
            onClick={() => setRunning((value) => !value)}
          >
            {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label="Reiniciar simulación"
            onClick={() => { setPhaseIndex(0); setRunning(true); }}
          >
            <RotateCcw size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      <nav className="agent-office__missions" aria-label="Tipos de misión">
        {missions.map((candidate) => (
          <button
            key={candidate.id}
            type="button"
            className={candidate.id === mission.id ? 'is-active' : ''}
            aria-pressed={candidate.id === mission.id}
            onClick={() => selectMission(candidate.id)}
          >
            {candidate.label}
          </button>
        ))}
      </nav>

      <div className="agent-office__world">
        <div className="agent-office__room" aria-label="Plano de la oficina">
          <div className="office-zone office-zone--research"><span>RESEARCH BAY</span></div>
          <div className="office-zone office-zone--engineering"><span>ENGINEERING</span></div>
          <div className="office-zone office-zone--operations"><span>OPS · CI</span></div>
          <div className="office-furniture office-furniture--library" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="office-furniture office-furniture--board" aria-hidden="true"><i /><i /><i /></div>
          <div className="office-furniture office-furniture--server" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="office-furniture office-furniture--table" aria-hidden="true"><i /><i /><i /></div>
          <div className="office-furniture office-furniture--coffee" aria-hidden="true"><i /></div>
          <div className="office-plant office-plant--one" aria-hidden="true"><i /><i /><i /></div>
          <div className="office-plant office-plant--two" aria-hidden="true"><i /><i /><i /></div>

          <svg className="agent-office__network" viewBox="0 0 100 60" aria-hidden="true" preserveAspectRatio="none">
            {agents.filter(({ id }) => id !== 'chatgpt').map((agent) => (
              <line
                key={agent.id}
                className={phase.active.includes(agent.id) ? 'is-active' : ''}
                data-agent={agent.id}
                x1="48" y1="29" x2={agent.id === 'gemini' || agent.id === 'perplexity' ? '19' : agent.id === 'codex' || agent.id === 'claude' ? '76' : agent.id === 'deepseek' ? '47' : '88'}
                y2={agent.id === 'gemini' || agent.id === 'codex' ? '16' : agent.id === 'perplexity' || agent.id === 'claude' ? '43' : '51'}
              />
            ))}
          </svg>

          <span className={`agent-office__task-token agent-office__task-token--${phaseIndex}`} aria-hidden="true"><Sparkles size={11} /></span>

          {agents.map((agent) => (
            <PixelAgent
              key={agent.id}
              agent={agent}
              active={phase.active.includes(agent.id)}
              selected={agent.id === selectedAgent.id}
              onSelect={() => setSelectedAgentId(agent.id)}
            />
          ))}

          <aside className="agent-office__inspector" role="region" aria-label={`Actividad de ${selectedAgent.name}`} aria-live="polite">
            <span style={{ '--agent-accent': selectedAgent.accent } as CSSProperties}>{selectedAgent.shortRole}</span>
            <strong>{selectedAgent.name}</strong>
            <p>{selectedActivity}</p>
            <small>{phase.active.includes(selectedAgent.id) ? 'TRABAJANDO AHORA' : 'EN ESPERA'}</small>
          </aside>
        </div>
      </div>

      <footer className="agent-office__timeline">
        <div className="agent-office__event">
          <span>{String(phaseIndex + 1).padStart(2, '0')}</span>
          <div><strong>{phase.label}</strong><small>{phase.event}</small></div>
        </div>
        <ol aria-label="Progreso de la misión">
          {mission.phases.map((item, index) => (
            <li key={item.label} className={index === phaseIndex ? 'is-current' : index < phaseIndex ? 'is-complete' : ''}>
              <button type="button" aria-label={`Ir a ${item.label}`} onClick={() => setPhaseIndex(index)}><i /></button>
            </li>
          ))}
        </ol>
        <span className="agent-office__progress" style={{ '--mission-progress': progress } as CSSProperties}>{progress}</span>
      </footer>
      <p className="agent-office__disclaimer">Representación conceptual de un flujo multiagente · Sin afiliación con los proveedores mostrados.</p>
    </section>
  );
}
