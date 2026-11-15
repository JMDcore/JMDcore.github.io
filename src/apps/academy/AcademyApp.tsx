import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
  useRef,
  useState,
} from 'react';
import { portfolioContent } from '../../content/portfolio';

const DRAG_THRESHOLD = 34;
const WHEEL_INTERVAL = 280;

function paddedIndex(value: number) {
  return value.toString().padStart(2, '0');
}

export function AcademyApp() {
  const credentials = portfolioContent.credentials;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const lastWheelAt = useRef(0);
  const hasMultipleCredentials = credentials.length > 1;
  const selectedCredential = credentials[selectedIndex] ?? credentials[0];

  const selectCredential = (index: number) => {
    setSelectedIndex(Math.max(0, Math.min(credentials.length - 1, index)));
  };

  const moveSelection = (delta: number) => {
    setSelectedIndex((current) =>
      Math.max(0, Math.min(credentials.length - 1, current + delta)),
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultipleCredentials) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveSelection(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveSelection(1);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      selectCredential(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      selectCredential(credentials.length - 1);
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!hasMultipleCredentials) return;

    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 8) return;

    event.preventDefault();
    const now = Date.now();
    if (now - lastWheelAt.current < WHEEL_INTERVAL) return;

    lastWheelAt.current = now;
    moveSelection(delta > 0 ? 1 : -1);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultipleCredentials) return;
    if (event.target instanceof Element && event.target.closest('a, button')) return;

    pointerStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
    if (Math.abs(delta) > DRAG_THRESHOLD) moveSelection(delta < 0 ? 1 : -1);
  };

  return (
    <article className="os-app academy-app">
      <header className="academy-app__header" role="group">
        <p className="app-eyebrow">FORMACIÓN</p>
        <h1>Una colección que sigue creciendo.</h1>
        <p>
          Cursos y credenciales incorporados únicamente cuando existe una fuente pública que los
          acredita.
        </p>
      </header>

      <section className="education-record">
        <div className="education-record__icon"><GraduationCap size={26} /></div>
        <div>
          <small>Formación académica · Actualidad</small>
          <h2>Grado en Ingeniería Informática</h2>
          <p>{portfolioContent.profile.university} · fase final de la carrera.</p>
        </div>
        <span className="status-pill">En curso</span>
      </section>

      <section className="credential-vault" aria-labelledby="credentials-title">
        <div className="credential-vault__heading">
          <div>
            <p className="app-eyebrow">ARCHIVO DE CREDENCIALES</p>
            <h2 id="credentials-title">Credenciales verificadas</h2>
          </div>
          <span>{paddedIndex(credentials.length)}</span>
        </div>

        <div
          className="credential-carousel"
          role="region"
          aria-label="Colección de credenciales"
          tabIndex={hasMultipleCredentials ? 0 : undefined}
          onKeyDown={handleKeyDown}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStartX.current = null; }}
        >
          <div className="credential-carousel__track">
            {credentials.map((credential, index) => {
              const offset = index - selectedIndex;
              const cardStyle = { '--credential-offset': offset } as CSSProperties;

              return (
                <article
                  className="credential-cover"
                  data-selected={index === selectedIndex}
                  data-offset={offset}
                  key={credential.id}
                  style={cardStyle}
                >
                  {hasMultipleCredentials && (
                    <button
                      className="credential-cover__select"
                      type="button"
                      aria-label={`Seleccionar ${credential.title}`}
                      onClick={() => selectCredential(index)}
                    />
                  )}
                  <div className="credential-cover__issuer">
                    <span>{credential.issuer.toUpperCase()}</span>
                    <i aria-hidden="true" />
                  </div>
                  <a
                    className="credential-cover__badge"
                    href={credential.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Verificar ${credential.title}`}
                  >
                    <img src={credential.image} alt={credential.imageAlt} />
                  </a>
                  <div className="credential-cover__body">
                    <strong>{credential.title}</strong>
                    <small>{credential.area}</small>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMultipleCredentials && (
            <>
              <button
                className="credential-carousel__button credential-carousel__button--previous"
                type="button"
                aria-label="Credencial anterior"
                disabled={selectedIndex === 0}
                onClick={() => moveSelection(-1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="credential-carousel__button credential-carousel__button--next"
                type="button"
                aria-label="Credencial siguiente"
                disabled={selectedIndex === credentials.length - 1}
                onClick={() => moveSelection(1)}
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}
        </div>

        {hasMultipleCredentials && (
          <div className="credential-carousel__footer">
            <span>{paddedIndex(selectedIndex + 1)} / {paddedIndex(credentials.length)}</span>
            <div aria-hidden="true">
              <i
                style={{
                  width: `${100 / credentials.length}%`,
                  transform: `translateX(${selectedIndex * 100}%)`,
                }}
              />
            </div>
            <small>Rueda · arrastre · ← →</small>
          </div>
        )}

        <section
          className="credential-detail"
          role="group"
          aria-label="Detalle de la credencial seleccionada"
          aria-live="polite"
        >
          <div className="credential-detail__copy">
            <span className="credential-detail__status">● CREDENCIAL VERIFICADA</span>
            <h2>{selectedCredential.title}</h2>
            <p>{selectedCredential.description}</p>
            <dl className="credential-detail__meta">
              <div><dt>Emisor</dt><dd>{selectedCredential.issuer}</dd></div>
              <div><dt>Área</dt><dd>{selectedCredential.area}</dd></div>
              <div><dt>Fecha</dt><dd>{selectedCredential.completedAt}</dd></div>
            </dl>
          </div>
          <a
            className="credential-detail__action"
            href={selectedCredential.verificationUrl}
            target="_blank"
            rel="noreferrer"
          >
            Abrir verificación <ExternalLink size={14} />
          </a>
        </section>
      </section>
    </article>
  );
}
