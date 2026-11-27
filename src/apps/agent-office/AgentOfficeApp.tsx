import { Activity, Box, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import { AgentHiveScene } from './AgentHiveScene';
import { AGENT_PROFILES, buildHiveAgents, type AgentId } from './agentOfficeSimulation';

type MissionId = 'product' | 'security' | 'automation';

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

const missions: Mission[] = [
  {
    id: 'product', label: 'Construir producto', title: 'Producto en construcción', brief: 'Siete especialidades convierten una necesidad en software verificable.',
    phases: [
      { label: 'Encargo', event: 'La misión entra por coordinación.', active: ['chatgpt'], activity: { chatgpt: 'Definiendo objetivo y alcance' } },
      { label: 'Contexto', event: 'Investigación y contexto avanzan en paralelo.', active: ['gemini', 'perplexity'], activity: { gemini: 'Interpretando documentos e interfaces', perplexity: 'Contrastando fuentes y evidencia' } },
      { label: 'Arquitectura', event: 'Las decisiones se prueban antes de construir.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Alineando dependencias', claude: 'Revisando arquitectura y riesgos' } },
      { label: 'Construcción', event: 'Código, pruebas e integración convergen.', active: ['codex', 'copilot'], activity: { codex: 'Implementando y ejecutando pruebas', copilot: 'Supervisando la integración' } },
      { label: 'Validación', event: 'El equipo revisa el resultado completo.', active: ['claude', 'deepseek', 'copilot'], activity: { claude: 'Ejecutando revisión técnica', deepseek: 'Buscando regresiones', copilot: 'Confirmando entrega en verde' } },
    ],
  },
  {
    id: 'security', label: 'Auditar seguridad', title: 'Auditoría defensiva', brief: 'Señales, hipótesis y correcciones se cruzan en una sala común.',
    phases: [
      { label: 'Alcance', event: 'Se delimita la superficie a proteger.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Definiendo el alcance', claude: 'Modelando límites de confianza' } },
      { label: 'Reconocimiento', event: 'Fuentes y artefactos se examinan.', active: ['gemini', 'perplexity'], activity: { gemini: 'Inspeccionando evidencias', perplexity: 'Contrastando avisos y técnicas' } },
      { label: 'Análisis', event: 'Las hipótesis se enfrentan a la evidencia.', active: ['deepseek', 'claude'], activity: { deepseek: 'Priorizando hallazgos', claude: 'Comprobando impacto' } },
      { label: 'Corrección', event: 'La defensa se convierte en código.', active: ['codex', 'copilot'], activity: { codex: 'Implementando la corrección', copilot: 'Ejecutando integración y pruebas' } },
      { label: 'Informe', event: 'El resultado queda documentado y verificable.', active: ['chatgpt', 'claude'], activity: { chatgpt: 'Ordenando evidencia final', claude: 'Cerrando riesgos y decisiones' } },
    ],
  },
  {
    id: 'automation', label: 'Automatizar proceso', title: 'Flujo autónomo', brief: 'Un proceso manual se transforma en un sistema observable.',
    phases: [
      { label: 'Mapa', event: 'Entradas y decisiones se hacen visibles.', active: ['chatgpt', 'gemini'], activity: { chatgpt: 'Separando decisiones y repeticiones', gemini: 'Clasificando entradas y formatos' } },
      { label: 'Diseño', event: 'El flujo define estados y recuperación.', active: ['claude', 'deepseek'], activity: { claude: 'Diseñando rutas de error', deepseek: 'Comparando alternativas' } },
      { label: 'Conectores', event: 'Las herramientas empiezan a colaborar.', active: ['codex', 'perplexity'], activity: { codex: 'Implementando tareas y condiciones', perplexity: 'Consultando documentación' } },
      { label: 'Operación', event: 'La automatización se prueba de extremo a extremo.', active: ['codex', 'copilot'], activity: { codex: 'Ejecutando el flujo completo', copilot: 'Validando trazabilidad' } },
      { label: 'Observación', event: 'El sistema queda medible y recuperable.', active: ['chatgpt', 'deepseek'], activity: { chatgpt: 'Contrastando el resultado', deepseek: 'Vigilando latencia y anomalías' } },
    ],
  },
];

const statusLabels = {
  running: 'TRABAJANDO',
  awaiting_approval: 'EN REVISIÓN',
  idle: 'DISPONIBLE',
} as const;

export function AgentOfficeApp() {
  const reducedMotion = useReducedMotionPreference();
  const [missionId, setMissionId] = useState<MissionId>('product');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>('chatgpt');
  const mission = missions.find(({ id }) => id === missionId) ?? missions[0];
  const phase = mission.phases[phaseIndex] ?? mission.phases[0];
  const hiveAgents = useMemo(() => buildHiveAgents(phase.active, phase.activity), [phase]);
  const selectedAgent = hiveAgents.find(({ id }) => id === selectedAgentId) ?? hiveAgents[0];
  const selectedProfile = AGENT_PROFILES.find(({ id }) => id === selectedAgent.id) ?? AGENT_PROFILES[0];

  useEffect(() => {
    if (!running || reducedMotion) return undefined;
    const timer = window.setInterval(() => setPhaseIndex((current) => (current + 1) % mission.phases.length), 6800);
    return () => window.clearInterval(timer);
  }, [mission.phases.length, reducedMotion, running]);

  function selectMission(nextMission: MissionId) {
    setMissionId(nextMission);
    setPhaseIndex(0);
    setRunning(true);
    setSelectedAgentId('chatgpt');
  }

  function restartMission() {
    setPhaseIndex(0);
    setRunning(true);
    setSelectedAgentId('chatgpt');
  }

  return (
    <section className={`agent-office agent-office-v3 ${running ? 'is-running' : 'is-paused'}`} aria-label="Oficina de agentes de IA" data-mission={mission.id} data-phase={phaseIndex}>
      <AgentHiveScene agents={hiveAgents} selectedAgentId={selectedAgent.id} paused={!running} onSelect={setSelectedAgentId} />

      <header className="agent-office-v3__hud">
        <div className="agent-office-v3__brand">
          <span><Activity size={13} aria-hidden="true" /> AGENT HIVE · LIVE 3D</span>
          <strong>{mission.title}</strong>
          <small>{mission.brief}</small>
        </div>
        <nav className="agent-office-v3__missions" aria-label="Tipos de misión">
          {missions.map((candidate) => (
            <button key={candidate.id} type="button" className={candidate.id === mission.id ? 'is-active' : ''} aria-pressed={candidate.id === mission.id} onClick={() => selectMission(candidate.id)}>{candidate.label}</button>
          ))}
        </nav>
        <div className="agent-office-v3__controls">
          <span title="Arrastra para mover · rueda para zoom"><Box size={14} aria-hidden="true" /> 3D</span>
          <button type="button" aria-label={running ? 'Pausar simulación' : 'Reanudar simulación'} onClick={() => setRunning((value) => !value)}>{running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>
          <button type="button" aria-label="Reiniciar simulación" onClick={restartMission}><RotateCcw size={15} aria-hidden="true" /></button>
        </div>
      </header>

      <aside className="agent-office-v3__agent-card" role="region" aria-label={`Actividad de ${selectedAgent.name}`} aria-live="polite" style={{ '--agent-accent': selectedAgent.appearance.shirt } as CSSProperties}>
        <span className="agent-office-v3__agent-mark"><Sparkles size={14} aria-hidden="true" /></span>
        <div>
          <small>{selectedProfile.specialty}</small>
          <strong>{selectedAgent.name}</strong>
          <p>{selectedAgent.task ?? 'Disponible para la siguiente fase.'}</p>
        </div>
        <em>{statusLabels[selectedAgent.status]}</em>
      </aside>

      <footer className="agent-office-v3__phase">
        <div><span>{String(phaseIndex + 1).padStart(2, '0')}</span><strong>{phase.label}</strong><small>{phase.event}</small></div>
        <ol aria-label="Progreso de la misión">
          {mission.phases.map((item, index) => (
            <li key={item.label} className={index === phaseIndex ? 'is-current' : index < phaseIndex ? 'is-complete' : ''}>
              <button type="button" aria-label={`Ir a ${item.label}`} onClick={() => setPhaseIndex(index)}><i /><span>{item.label}</span></button>
            </li>
          ))}
        </ol>
      </footer>
      <p className="agent-office-v3__note">Simulación conceptual · WebGL en tiempo real · Arrastra para explorar.</p>
    </section>
  );
}
