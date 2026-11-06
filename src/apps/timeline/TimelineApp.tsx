import { CheckCircle2 } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';

export function TimelineApp() {
  const entries = [...portfolioContent.timeline].sort(
    (left, right) => right.sortOrder - left.sortOrder,
  );

  return (
    <article className="timeline-app">
      <header role="group">
        <p className="app-eyebrow">TIMELINE</p>
        <h1>Aprendizaje que deja rastro.</h1>
        <p>Solo aparecen hitos y credenciales respaldados por información verificable.</p>
      </header>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id}>
            <span className="timeline-app__marker"><CheckCircle2 size={18} aria-hidden="true" /></span>
            <time>{entry.date}</time>
            <div><h2>{entry.title}</h2><p>{entry.description}</p></div>
          </li>
        ))}
      </ol>
    </article>
  );
}
