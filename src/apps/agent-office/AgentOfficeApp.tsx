import { Activity, DoorOpen, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import studioBackground from '../../assets/agent-office/studio-background.png';
import agent0 from '../../assets/agent-office/agent-0.png';
import agent1 from '../../assets/agent-office/agent-1.png';
import agent2 from '../../assets/agent-office/agent-2.png';
import agent3 from '../../assets/agent-office/agent-3.png';
import agent4 from '../../assets/agent-office/agent-4.png';
import agent5 from '../../assets/agent-office/agent-5.png';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import { buildArrivalRoute, getAgentStagePosition, type AgentId } from './agentOfficeSimulation';

type MissionId = 'product' | 'security' | 'automation';

interface Agent {
  id: AgentId;
  name: string;
  role: string;
  shortRole: string;
  accent: string;
  sprite: string;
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
  { id: 'chatgpt', name: 'ChatGPT', role: 'Dirección de misión', shortRole: 'ORQUESTACIÓN', accent: '#7ae7bd', sprite: agent1, idle: 'Mantiene el objetivo y las dependencias visibles.' },
  { id: 'codex', name: 'Codex', role: 'Ingeniería de software', shortRole: 'DESARROLLO', accent: '#b7f4d2', sprite: agent0, idle: 'Prepara el entorno y espera el siguiente bloque de trabajo.' },
  { id: 'claude', name: 'Claude Code', role: 'Arquitectura y revisión', shortRole: 'ARQUITECTURA', accent: '#f2a87f', sprite: agent2, idle: 'Revisa estructura, decisiones y riesgos técnicos.' },
  { id: 'deepseek', name: 'DeepSeek', role: 'Análisis y optimización', shortRole: 'ANÁLISIS', accent: '#88a1ff', sprite: agent3, idle: 'Observa rendimiento, contexto y cuellos de botella.' },
  { id: 'gemini', name: 'Gemini', role: 'Contexto multimodal', shortRole: 'MULTIMODAL', accent: '#75bcff', sprite: agent4, idle: 'Organiza documentos, imágenes y señales de entrada.' },
  { id: 'perplexity', name: 'Perplexity', role: 'Investigación verificable', shortRole: 'RESEARCH', accent: '#59d5cc', sprite: agent5, idle: 'Mantiene fuentes y referencias listas para consulta.' },
  { id: 'copilot', name: 'GitHub Copilot', role: 'Integración continua', shortRole: 'INTEGRACIÓN', accent: '#c09aff', sprite: agent0, idle: 'Vigila repositorio, pruebas y entrega.' },
];

const missions: Mission[] = [
  {
    id: 'product', label: 'Construir producto', title: 'Producto en construcción', brief: 'Siete especialidades convierten una necesidad en software verificable.',
    phases: [
      { label: 'Encargo', event: 'La misión entra por coordinación.', active: ['chatgpt'], activity: { chatgpt: 'Convierte la petición en objetivo, alcance y tareas.' } },
      { label: 'Contexto', event: 'Investigación y contexto avanzan en paralelo.', active: ['gemini', 'perplexity'], activity: { gemini: 'Interpreta documentos e interfaces.', perplexity: 'Contrasta fuentes y devuelve evidencia.' } },
      { label: 'Arquitectura', event: 'Las decisiones se prueban antes de construir.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Alinea las dependencias.', claude: 'Diseña el sistema y anticipa riesgos.' } },
      { label: 'Construcción', event: 'Código, pruebas e integración convergen.', active: ['codex', 'copilot'], activity: { codex: 'Implementa y prueba la funcionalidad.', copilot: 'Supervisa la integración del cambio.' } },
      { label: 'Validación', event: 'El equipo revisa el resultado completo.', active: ['claude', 'deepseek', 'copilot'], activity: { claude: 'Ejecuta la revisión técnica.', deepseek: 'Busca regresiones y optimizaciones.', copilot: 'Confirma la entrega en verde.' } },
    ],
  },
  {
    id: 'security', label: 'Auditar seguridad', title: 'Auditoría defensiva', brief: 'Señales, hipótesis y correcciones se cruzan en una sala común.',
    phases: [
      { label: 'Alcance', event: 'Se delimita la superficie a proteger.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Define el alcance de la revisión.', claude: 'Modela activos y límites de confianza.' } },
      { label: 'Reconocimiento', event: 'Fuentes y artefactos se examinan.', active: ['gemini', 'perplexity'], activity: { gemini: 'Inspecciona evidencias visuales.', perplexity: 'Contrasta avisos y técnicas.' } },
      { label: 'Análisis', event: 'Las hipótesis se enfrentan a la evidencia.', active: ['deepseek', 'claude'], activity: { deepseek: 'Prioriza patrones y hallazgos.', claude: 'Comprueba impacto y rutas plausibles.' } },
      { label: 'Corrección', event: 'La defensa se convierte en código.', active: ['codex', 'copilot'], activity: { codex: 'Implementa la corrección y su regresión.', copilot: 'Ejecuta pruebas e integración.' } },
      { label: 'Informe', event: 'El resultado queda documentado y verificable.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Ordena la evidencia final.', claude: 'Cierra riesgos y decisiones.' } },
    ],
  },
  {
    id: 'automation', label: 'Automatizar proceso', title: 'Flujo autónomo', brief: 'Un proceso manual se transforma en un sistema observable.',
    phases: [
      { label: 'Mapa', event: 'Entradas y decisiones se hacen visibles.', active: ['chatgpt', 'gemini'], activity: { chatgpt: 'Separa decisiones y repeticiones.', gemini: 'Clasifica entradas y formatos.' } },
      { label: 'Diseño', event: 'El flujo define estados y recuperación.', active: ['claude', 'deepseek'], activity: { claude: 'Diseña secuencias y rutas de error.', deepseek: 'Compara alternativas eficientes.' } },
      { label: 'Conectores', event: 'Las herramientas empiezan a colaborar.', active: ['codex', 'perplexity'], activity: { codex: 'Implementa tareas y condiciones.', perplexity: 'Consulta documentación de integración.' } },
      { label: 'Operación', event: 'La automatización se prueba de extremo a extremo.', active: ['codex', 'copilot'], activity: { codex: 'Ejecuta el flujo completo.', copilot: 'Valida integración y trazabilidad.' } },
      { label: 'Observación', event: 'El sistema queda medible y recuperable.', active: ['chatgpt', 'deepseek'], activity: { chatgpt: 'Contrasta el resultado con el objetivo.', deepseek: 'Vigila latencia y anomalías.' } },
    ],
  },
];

function AgentActor({ agent, index, active, selected, phaseIndex, arrived, arrivalRun, onSelect }: {
  agent: Agent;
  index: number;
  active: boolean;
  selected: boolean;
  phaseIndex: number;
  arrived: boolean;
  arrivalRun: number;
  onSelect(): void;
}) {
  const route = buildArrivalRoute(agent.id);
  const position = getAgentStagePosition(agent.id, active, phaseIndex);
  const style = {
    '--agent-accent': agent.accent,
    '--agent-sprite': `url(${agent.sprite})`,
    '--agent-x': `${position.x}%`, '--agent-y': `${position.y}%`,
    '--route-x0': `${route[0].x}%`, '--route-y0': `${route[0].y}%`,
    '--route-x1': `${route[1].x}%`, '--route-y1': `${route[1].y}%`,
    '--route-x2': `${route[2].x}%`, '--route-y2': `${route[2].y}%`,
    '--route-x3': `${route[3].x}%`, '--route-y3': `${route[3].y}%`,
    '--arrival-delay': `${index * 130}ms`,
  } as CSSProperties;

  return (
    <button
      key={`${agent.id}-${arrivalRun}`}
      className={`agent-actor ${arrived ? 'is-arrived' : 'is-arriving'} ${active ? 'is-working' : 'is-idle'} ${selected ? 'is-selected' : ''}`}
      style={style}
      type="button"
      aria-label={`Ver actividad de ${agent.name}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="agent-actor__signal" aria-hidden="true"><i /><i /><i /></span>
      <span className="agent-actor__sprite" aria-hidden="true" />
      <span className="agent-actor__identity"><strong>{agent.name}</strong><small>{active ? agent.shortRole : 'EN ESPERA'}</small></span>
    </button>
  );
}

export function AgentOfficeApp() {
  const reducedMotion = useReducedMotionPreference();
  const [missionId, setMissionId] = useState<MissionId>('product');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [arrived, setArrived] = useState(reducedMotion);
  const [arrivalRun, setArrivalRun] = useState(0);
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>('chatgpt');
  const mission = missions.find(({ id }) => id === missionId) ?? missions[0];
  const phase = mission.phases[phaseIndex] ?? mission.phases[0];
  const selectedAgent = agents.find(({ id }) => id === selectedAgentId) ?? agents[0];
  const selectedActive = phase.active.includes(selectedAgent.id);
  const selectedActivity = phase.activity[selectedAgent.id] ?? selectedAgent.idle;

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setTimeout(() => setArrived(true), 3000);
    return () => window.clearTimeout(timer);
  }, [arrivalRun, reducedMotion]);

  useEffect(() => {
    if (!running || reducedMotion) return undefined;
    const timer = window.setInterval(() => setPhaseIndex((current) => (current + 1) % mission.phases.length), 4800);
    return () => window.clearInterval(timer);
  }, [mission.phases.length, reducedMotion, running]);

  const progress = useMemo(() => Math.round(((phaseIndex + 1) / mission.phases.length) * 100), [mission.phases.length, phaseIndex]);

  function selectMission(nextMission: MissionId) {
    setMissionId(nextMission);
    setPhaseIndex(0);
    setRunning(true);
  }

  function replayArrival() {
    setArrived(reducedMotion);
    setArrivalRun((value) => value + 1);
    setRunning(true);
  }

  return (
    <section className={`agent-office agent-office-v2 ${running ? 'is-running' : 'is-paused'}`} aria-label="Oficina de agentes de IA" data-mission={mission.id} data-phase={phaseIndex}>
      <div className="agent-office-v2__scene" aria-label="Oficina interactiva de agentes">
        <img className="agent-office-v2__backdrop" src={studioBackground} alt="Estudio de software con siete puestos, laboratorio, biblioteca y sala de reunión" />
        <div className="agent-office-v2__light" aria-hidden="true" />
        <svg className="agent-office-v2__flow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {phase.active.map((agentId, index) => {
            const point = getAgentStagePosition(agentId, true, phaseIndex);
            return <path key={agentId} style={{ '--path-delay': `${index * 180}ms` } as CSSProperties} d={`M ${point.x} ${point.y} Q 50 48 50 55`} />;
          })}
        </svg>

        {agents.map((agent, index) => (
          <AgentActor key={`${agent.id}-${arrivalRun}`} agent={agent} index={index} active={phase.active.includes(agent.id)} selected={selectedAgent.id === agent.id} phaseIndex={phaseIndex} arrived={arrived} arrivalRun={arrivalRun} onSelect={() => setSelectedAgentId(agent.id)} />
        ))}
        <div className="agent-office-v2__foreground" aria-hidden="true"><img src={studioBackground} alt="" /></div>

        <header className="agent-office-v2__hud">
          <div className="agent-office-v2__brand">
            <span><Activity size={13} aria-hidden="true" /> MULTI-AGENT LAB</span>
            <strong>{mission.title}</strong>
            <small>{mission.brief}</small>
          </div>
          <nav className="agent-office-v2__missions" aria-label="Tipos de misión">
            {missions.map((candidate) => (
              <button key={candidate.id} type="button" className={candidate.id === mission.id ? 'is-active' : ''} aria-pressed={candidate.id === mission.id} onClick={() => selectMission(candidate.id)}>{candidate.label}</button>
            ))}
          </nav>
          <div className="agent-office-v2__controls">
            <button type="button" aria-label="Reproducir entrada de agentes" title="Reproducir entrada" onClick={replayArrival}><DoorOpen size={15} aria-hidden="true" /></button>
            <button type="button" aria-label={running ? 'Pausar simulación' : 'Reanudar simulación'} onClick={() => setRunning((value) => !value)}>{running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>
            <button type="button" aria-label="Reiniciar simulación" onClick={() => { setPhaseIndex(0); replayArrival(); }}><RotateCcw size={15} aria-hidden="true" /></button>
          </div>
        </header>

        <aside className="agent-office-v2__agent-card" role="region" aria-label={`Actividad de ${selectedAgent.name}`} aria-live="polite" style={{ '--agent-accent': selectedAgent.accent } as CSSProperties}>
          <span className="agent-office-v2__agent-mark"><Sparkles size={14} aria-hidden="true" /></span>
          <div><small>{selectedAgent.shortRole}</small><strong>{selectedAgent.name}</strong><p>{selectedActivity}</p></div>
          <em>{selectedActive ? 'TRABAJANDO' : 'DISPONIBLE'}</em>
        </aside>

        <footer className="agent-office-v2__timeline">
          <div className="agent-office-v2__event"><span>{String(phaseIndex + 1).padStart(2, '0')}</span><div><strong>{phase.label}</strong><small>{phase.event}</small></div></div>
          <ol aria-label="Progreso de la misión">
            {mission.phases.map((item, index) => (
              <li key={item.label} className={index === phaseIndex ? 'is-current' : index < phaseIndex ? 'is-complete' : ''}><button type="button" aria-label={`Ir a ${item.label}`} onClick={() => setPhaseIndex(index)}><i /></button></li>
            ))}
          </ol>
          <span className="agent-office-v2__progress"><i style={{ width: `${progress}%` }} />{progress}%</span>
        </footer>
        <p className="agent-office-v2__disclaimer">Simulación conceptual · Los agentes ilustran especialidades, no conexiones activas con proveedores.</p>
      </div>
    </section>
  );
}
