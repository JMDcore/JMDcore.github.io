import { useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import type { Agent, AgentHiveApi } from 'agent-hive';
import type { AgentHiveProps } from 'agent-hive/react';
import { AGENT_HIVE_LAYOUT, AGENT_PROFILES, type AgentId, type HiveAgentSnapshot } from './agentOfficeSimulation';

interface AgentHiveSceneProps {
  agents: HiveAgentSnapshot[];
  selectedAgentId: AgentId;
  paused: boolean;
  onSelect(agentId: AgentId): void;
  onReady?(api: AgentHiveApi): void;
  className?: string;
  style?: CSSProperties;
}

const agentIds = new Set<AgentId>(AGENT_PROFILES.map(({ id }) => id));

function isAgentId(value: string): value is AgentId {
  return agentIds.has(value as AgentId);
}

export function supportsWebGL2(): boolean {
  if (typeof window === 'undefined' || typeof window.WebGL2RenderingContext !== 'function') return false;
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

const duskClock = () => new Date(2026, 10, 27, 17, 42, 0);

export function AgentHiveScene({ agents, selectedAgentId, paused, onSelect, onReady, className, style }: AgentHiveSceneProps) {
  const apiRef = useRef<AgentHiveApi | null>(null);
  const webGLAvailable = supportsWebGL2();
  const hiveAgents = useMemo(() => agents.map((agent) => ({ ...agent })) as Agent[], [agents]);
  const [HiveComponent, setHiveComponent] = useState<ComponentType<AgentHiveProps> | null>(null);

  useEffect(() => {
    if (!webGLAvailable) return undefined;
    let active = true;
    void import('agent-hive/react').then(({ AgentHive }) => {
      if (active) setHiveComponent(() => AgentHive);
    });
    return () => { active = false; };
  }, [webGLAvailable]);

  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    api.select(selectedAgentId);
    api.focus(selectedAgentId);
  }, [selectedAgentId]);

  function handleReady(api: AgentHiveApi) {
    apiRef.current = api;
    api.setSystemStatus('ok');
    api.select(selectedAgentId);
    onReady?.(api);
  }

  function handleCanvasSelect(id: string | null) {
    if (id && isAgentId(id)) onSelect(id);
  }

  return (
    <section
      className={`agent-hive-scene ${paused ? 'is-paused' : 'is-live'} ${className ?? ''}`}
      style={style}
      aria-label="Oficina tridimensional de agentes"
      data-renderer={webGLAvailable ? 'webgl' : 'fallback'}
    >
      {webGLAvailable && HiveComponent ? (
        <HiveComponent
          agents={hiveAgents}
          layout={AGENT_HIVE_LAYOUT}
          language="en"
          labels={{
            agents: 'agentes',
            working: 'trabajando',
            needAttention: 'requieren atención',
            legend: ['Trabajando', 'Esperando revisión', 'Error', 'Necesita atención', 'Disponible'],
            error: 'Error',
            awaitingApproval: 'En revisión',
            needsAttention: 'Necesita atención',
            staff: 'equipo',
            roles: { security: 'Seguridad', technician: 'Sistemas', tester: 'Calidad', barista: 'Café', other: 'Equipo' },
            phases: { dawn: 'AMANECER', day: 'DÍA', dusk: 'ATARDECER', night: 'NOCHE' },
          }}
          shadows
          quality="high"
          extraStaff={2}
          legend={false}
          hud={false}
          controls
          wheelZoom="always"
          zoom={0.88}
          labelScale={0.78}
          fps={30}
          clock={duskClock}
          chiefWalks
          chatter
          chatLines={{
            casual: [['¿Todo en orden?', 'Todo estable.'], ['¿Siguiente paso?', 'Validar y continuar.']],
            work: [['¿Cómo avanza?', 'Construyendo.'], ['Tengo contexto nuevo.', 'Compártelo.']],
            cafe: [['Pausa breve.', 'Luego seguimos.']],
            evening: [['Última revisión.', 'Cerramos en verde.']],
            chief: [['¿Algún bloqueo?', 'Ninguno por ahora.']],
            chiefTask: [['Estado de {viec}', 'Avanza según lo previsto.']],
          }}
          systemStatus="ok"
          onSelect={handleCanvasSelect}
          onReady={handleReady}
          className="agent-hive-scene__canvas"
          style={{ height: '100%' }}
        />
      ) : webGLAvailable ? (
        <div className="agent-hive-scene__loading" role="status">Preparando oficina 3D…</div>
      ) : (
        <div className="agent-hive-scene__fallback" role="status">
          <strong>La oficina 3D necesita WebGL 2</strong>
          <span>Puedes seguir explorando los agentes desde el selector.</span>
        </div>
      )}

      <nav className="agent-hive-scene__roster" aria-label="Seleccionar agente">
        {agents.map((agent) => (
          <button
            key={agent.id}
            type="button"
            className={agent.id === selectedAgentId ? 'is-selected' : ''}
            aria-label={`Seleccionar ${agent.name}`}
            aria-pressed={agent.id === selectedAgentId}
            onClick={() => onSelect(agent.id)}
          >
            <i style={{ '--agent-color': agent.appearance.shirt } as CSSProperties} aria-hidden="true" />
            <span>{agent.model.short}</span>
          </button>
        ))}
      </nav>

      {paused && <span className="agent-hive-scene__paused">SIMULACIÓN EN PAUSA</span>}
    </section>
  );
}
