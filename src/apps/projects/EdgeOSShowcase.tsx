import mark from '../../assets/projects/edgeos-mark.svg';
import type { Project } from '../../content/types';
import './edgeos.css';

export function EdgeOSShowcase({ project }: { project: Project }) {
  const values = ['2920', '2600', '181'];
  return (
    <section className="edgeos" aria-label={`Presentación destacada de ${project.name}`}>
      <header>
        <img src={mark} width="29" height="26" alt="" />
        <div>
          <small>{project.identity.label}</small>
          <strong>{project.identity.frameLabel}</strong>
        </div>
      </header>
      <img className="edgeos__screen" src={project.image} alt={project.imageAlt} />
      <ol aria-label={`Capacidades destacadas de ${project.name}`}>
        {project.identity.signals.map((label, index) => (
          <li key={label}>
            <span>{label}</span>
            <strong>{values[index]}</strong>
          </li>
        ))}
      </ol>
      <p>
        Sube el umbral a 3200 y revisa la muestra de los 4,5 s.
        ¿Por qué cambia el aviso pero la salida sigue en 181?
      </p>
    </section>
  );
}
