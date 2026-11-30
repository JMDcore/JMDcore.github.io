import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { portfolioContent } from '../../content/portfolio';
import type { Credential } from '../../content/types';

const DRAG_THRESHOLD = 34;
const WHEEL_INTERVAL = 280;

type ExhibitCredential = Credential & {
  preview?: boolean;
  mark?: string;
  accent?: string;
};

const previewCredentials: ExhibitCredential[] = [
  {
    id: 'preview-google-cloud',
    title: 'AI Engineering',
    issuer: 'Google Cloud',
    area: 'IA aplicada',
    status: 'Vista previa',
    description: 'Muestra temporal para visualizar una futura credencial de inteligencia artificial.',
    completedAt: 'Demo',
    image: '',
    imageAlt: '',
    verificationUrl: '',
    preview: true,
    mark: 'GC',
    accent: '#4285f4',
  },
  {
    id: 'preview-cisco',
    title: 'Networking Essentials',
    issuer: 'Cisco Networking Academy',
    area: 'Redes y seguridad',
    status: 'Vista previa',
    description: 'Muestra temporal para comprobar cómo convivirán credenciales con títulos más largos.',
    completedAt: 'Demo',
    image: '',
    imageAlt: '',
    verificationUrl: '',
    preview: true,
    mark: 'CISCO',
    accent: '#00a0d2',
  },
  {
    id: 'preview-codesignal',
    title: 'General Coding Framework',
    issuer: 'CodeSignal',
    area: 'Evaluación técnica',
    status: 'Vista previa',
    description: 'Muestra temporal de una acreditación técnica centrada en resolución de problemas.',
    completedAt: 'Demo',
    image: '',
    imageAlt: '',
    verificationUrl: '',
    preview: true,
    mark: 'CS',
    accent: '#7c4dff',
  },
  {
    id: 'preview-deeplearning-ai',
    title: 'Generative AI Systems',
    issuer: 'DeepLearning.AI',
    area: 'Modelos generativos',
    status: 'Vista previa',
    description: 'Muestra temporal para explorar una colección con diferentes colores y emisores.',
    completedAt: 'Demo',
    image: '',
    imageAlt: '',
    verificationUrl: '',
    preview: true,
    mark: 'DL',
    accent: '#ff4f64',
  },
  {
    id: 'preview-microsoft-learn',
    title: 'Cloud Automation',
    issuer: 'Microsoft Learn',
    area: 'Cloud y automatización',
    status: 'Vista previa',
    description: 'Muestra temporal del aspecto que tendrá una biblioteca de credenciales más extensa.',
    completedAt: 'Demo',
    image: '',
    imageAlt: '',
    verificationUrl: '',
    preview: true,
    mark: 'ML',
    accent: '#00a4ef',
  },
];

function paddedIndex(value: number) {
  return value.toString().padStart(2, '0');
}

export function AcademyApp() {
  const credentials: ExhibitCredential[] = import.meta.env.MODE === 'development'
    ? [...portfolioContent.credentials, ...previewCredentials]
    : portfolioContent.credentials;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const lastWheelAt = useRef(0);
  const hasMultipleCredentials = credentials.length > 1;
  const selectedCredential = credentials[selectedIndex] ?? credentials[0];
  const previewCount = credentials.filter((credential) => credential.preview).length;

  const selectCredential = (index: number) => {
    setSelectedIndex(Math.max(0, Math.min(credentials.length - 1, index)));
  };

  const moveSelection = (delta: number) => {
    setSelectedIndex((current) =>
      Math.max(0, Math.min(credentials.length - 1, current + delta)),
    );
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || !hasMultipleCredentials) return undefined;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;
      if (Math.abs(delta) < 8) return;

      const now = Date.now();
      if (now - lastWheelAt.current < WHEEL_INTERVAL) return;

      lastWheelAt.current = now;
      setSelectedIndex((current) => Math.max(
        0,
        Math.min(credentials.length - 1, current + (delta > 0 ? 1 : -1)),
      ));
    };

    carousel.addEventListener('wheel', handleWheel, { passive: false });
    return () => carousel.removeEventListener('wheel', handleWheel);
  }, [credentials.length, hasMultipleCredentials]);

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
      <section className="credential-vault" aria-labelledby="credentials-title">
        <div className="credential-vault__heading">
          <div>
            <p className="app-eyebrow">
              {previewCount > 0 ? 'ACADEMY · PREVISUALIZACIÓN LOCAL' : 'ACADEMY · ARCHIVO VERIFICADO'}
            </p>
            <h2 id="credentials-title">
              {previewCount > 0 ? 'Expositor de credenciales' : 'Credenciales verificadas'}
            </h2>
          </div>
          <span aria-label={`${credentials.length} piezas en el expositor`}>
            <strong>{paddedIndex(credentials.length)}</strong>
            <small>{previewCount > 0 ? `01 real · ${paddedIndex(previewCount)} demo` : 'credenciales'}</small>
          </span>
        </div>

        <div
          ref={carouselRef}
          className="credential-carousel"
          role="region"
          aria-label="Colección de credenciales"
          tabIndex={hasMultipleCredentials ? 0 : undefined}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStartX.current = null; }}
        >
          <div className="credential-carousel__track">
            {credentials.map((credential, index) => {
              const offset = index - selectedIndex;
              const cardStyle = {
                '--credential-offset': offset,
                '--credential-accent': credential.accent ?? '#4d83d6',
              } as CSSProperties;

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
                    <i aria-hidden="true">{credential.preview ? 'DEMO' : ''}</i>
                  </div>
                  {credential.preview ? (
                    <span
                      className="credential-cover__badge credential-cover__badge--preview"
                      aria-label={`${credential.title}, muestra visual`}
                    >
                      <strong>{credential.mark}</strong>
                      <small>DEMO</small>
                    </span>
                  ) : (
                    <a
                      className="credential-cover__badge"
                      href={credential.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Verificar ${credential.title}`}
                    >
                      <img src={credential.image} alt={credential.imageAlt} />
                    </a>
                  )}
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
            <span className="credential-detail__status">
              {selectedCredential.preview
                ? 'MUESTRA VISUAL · NO ES UNA CREDENCIAL REAL'
                : 'CREDENCIAL VERIFICADA'}
            </span>
            <h2>{selectedCredential.title}</h2>
            <p>{selectedCredential.description}</p>
            <dl className="credential-detail__meta">
              <div><dt>Emisor</dt><dd>{selectedCredential.issuer}</dd></div>
              <div><dt>Área</dt><dd>{selectedCredential.area}</dd></div>
              <div><dt>Fecha</dt><dd>{selectedCredential.completedAt}</dd></div>
            </dl>
          </div>
          {selectedCredential.preview ? (
            <span className="credential-detail__action credential-detail__action--preview">
              Solo demostración
            </span>
          ) : (
            <a
              className="credential-detail__action"
              href={selectedCredential.verificationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir verificación <ExternalLink size={14} />
            </a>
          )}
        </section>
      </section>
    </article>
  );
}
