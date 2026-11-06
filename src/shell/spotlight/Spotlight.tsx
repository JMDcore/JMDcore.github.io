import { CornerDownLeft, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { PortfolioRoute } from '../../routing/portfolio-route';
import { searchPortfolio, type SearchDocument } from './search';

interface SpotlightProps {
  index: SearchDocument[];
  onActivate(route: PortfolioRoute): void;
  onClose(): void;
}

const kindLabels: Record<SearchDocument['kind'], string> = {
  action: 'Acción',
  app: 'Aplicación',
  project: 'Proyecto',
  credential: 'Credencial',
  skill: 'Capacidad',
};

export function Spotlight({ index, onActivate, onClose }: SpotlightProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchPortfolio(query, index), [index, query]);

  useEffect(() => inputRef.current?.focus(), []);

  function activate(document: SearchDocument | undefined) {
    if (!document) return;
    onActivate(document.route);
  }

  return (
    <div className="overlay-scrim spotlight-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="spotlight glass-surface" role="dialog" aria-modal="true" aria-label="Spotlight">
        <div className="spotlight__search">
          <Search size={22} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="searchbox"
            aria-label="Buscar en el portfolio"
            placeholder="Busca proyectos, habilidades o aplicaciones"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((current) => Math.min(current + 1, results.length - 1));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((current) => Math.max(current - 1, 0));
              } else if (event.key === 'Enter') {
                event.preventDefault();
                activate(results[activeIndex]);
              }
            }}
          />
          <kbd>esc</kbd>
        </div>
        <div className="spotlight__results" role="listbox" aria-label="Resultados">
          {results.map((document, position) => (
            <button
              type="button"
              role="option"
              aria-selected={position === activeIndex}
              aria-label={document.kind === 'action' ? document.label : `Abrir ${document.label}`}
              className="spotlight__result"
              key={document.id}
              onMouseEnter={() => setActiveIndex(position)}
              onClick={() => activate(document)}
            >
              <span className="spotlight__result-kind" aria-hidden="true">{kindLabels[document.kind]}</span>
              <span>
                <strong>{document.label}</strong>
                <small aria-hidden="true">{document.description}</small>
              </span>
              <CornerDownLeft size={16} aria-hidden="true" />
            </button>
          ))}
          {results.length === 0 ? (
            <p className="spotlight__empty">No hay resultados. Prueba con “automatización” o “ClientFlow”.</p>
          ) : null}
        </div>
        <footer className="spotlight__footer">
          <span>↑↓ Navegar</span><span>↵ Abrir</span><span>esc Cerrar</span>
        </footer>
      </section>
    </div>
  );
}
