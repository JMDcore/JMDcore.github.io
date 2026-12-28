import { Check, LockKeyhole } from 'lucide-react';
import type { Project } from '../../content/types';
import './shift.css';

const candidates = [
  { id: 'saul', name: 'Saúl Díaz', before: 16, rest: 96, result: 'Una noche de trabajo' },
  { id: 'ana', name: 'Ana Pérez', before: 32, rest: 16, result: 'Dos noches seguidas' },
] as const;

export type Relief = (typeof candidates)[number]['id'];

interface ShiftProps {
  project: Project;
  selected: Relief;
  onSelect(candidate: Relief): void;
}

export function ShiftShowcase({ project, selected, onSelect }: ShiftProps) {
  const choice = candidates.find(({ id }) => id === selected)!;

  return (
    <section className="shift-study" aria-label="Presentación destacada de Shift">
      <figure>
        <img src={project.image} alt={project.imageAlt} width="760" height="260" />
        <figcaption>
          <span>{project.identity.label} · TENERIFE</span>
          <strong>
            22:00 – 06:00<sup>+1</sup>
          </strong>
          <span>Sábado · Baja de Lucía</span>
        </figcaption>
      </figure>
      <div className="shift-study__choices" role="group" aria-label="Elige un relevo para la demo">
        <div className="shift-study__labels" aria-hidden="true">
          <span>Elige relevo</span>
          <span>Horas</span>
          <span>Descanso previo</span>
        </div>
        {candidates.map((candidate) => (
          <button
            type="button"
            key={candidate.id}
            onClick={() => onSelect(candidate.id)}
            aria-pressed={candidate.id === selected}
          >
            <strong>
              <i aria-hidden="true">{candidate.id === selected && <Check size={12} strokeWidth={3} />}</i>
              {candidate.name}
            </strong>
            <span>
              {candidate.before} → {candidate.before + 8} h
            </span>
            <span>
              {candidate.rest} h<span className="shift-study__sr"> de descanso previo</span>
            </span>
          </button>
        ))}
      </div>
      <div className="shift-study__result" aria-live="polite">
        <strong>35/35 plazas</strong>
        <span>{choice.result}</span>
      </div>
      <div className="shift-study__days" aria-hidden="true">
        {Array.from({ length: 7 }, (_, day) => (
          <span key={day}>
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        ))}
      </div>
      <p className="shift-study__caption">
        <span>Ejemplo con datos ficticios</span>
        <span>
          <LockKeyhole size={12} aria-hidden="true" /> Código privado
        </span>
      </p>
    </section>
  );
}

export function ShiftMark() {
  return (
    <svg viewBox="0 0 36 32" width="36" height="32" fill="currentColor" aria-hidden="true">
      <path d="M1 18 10.1 4.4A5.4 5.4 0 0 1 14.6 2H36l-5.8 8.7H17L12.1 18Z" />
      <path d="m35 14-9.1 13.6a5.4 5.4 0 0 1-4.5 2.4H0l5.8-8.7H19l4.9-7.3Z" />
    </svg>
  );
}
