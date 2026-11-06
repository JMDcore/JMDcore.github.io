import { ChevronLeft, ChevronRight, Compass, Mail, X } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import { portfolioContent } from '../content/portfolio';
import { navigateToRoute } from '../routing/portfolio-route';
import { useWindowStore } from '../window-manager/store';
import { TOUR_STEPS } from './tour-steps';

interface GuidedTourProps {
  open: boolean;
  onClose(): void;
  returnFocusRef: RefObject<HTMLElement | null>;
}

function activateApp(appId: NonNullable<(typeof TOUR_STEPS)[number]['appId']>) {
  const { windows, dispatch } = useWindowStore.getState();
  const instance = windows.find((candidate) => candidate.appId === appId);

  if (!instance) {
    dispatch({ type: 'open', appId });
  } else if (instance.minimized) {
    dispatch({ type: 'restore', windowId: instance.id });
  } else {
    dispatch({ type: 'focus', windowId: instance.id });
  }
}

function restoreTourFocus(returnFocusRef: RefObject<HTMLElement | null>) {
  queueMicrotask(() => {
    const trigger = returnFocusRef.current;
    if (trigger?.isConnected) {
      trigger.focus();
      return;
    }
    document.querySelector<HTMLElement>('[data-tour-focus-fallback]')?.focus();
  });
}

export function GuidedTour({ open, onClose, returnFocusRef }: GuidedTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const step = TOUR_STEPS[stepIndex];
  const finalStep = stepIndex === TOUR_STEPS.length - 1;

  useEffect(() => {
    if (!open) {
      setStepIndex(0);
      return;
    }

    queueMicrotask(() => dialogRef.current?.focus());
  }, [open]);

  useEffect(() => {
    if (!open || !step.route || !step.appId) return;
    activateApp(step.appId);
    navigateToRoute(step.route);
  }, [open, step]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        restoreTourFocus(returnFocusRef);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose, open, returnFocusRef]);

  if (!open) return null;

  function closeTour() {
    onClose();
    restoreTourFocus(returnFocusRef);
  }

  function keepFocusInDialog(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab' || !dialogRef.current) return;

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'),
    );
    const first = focusable[0];
    const last = focusable.at(-1);

    if (!first || !last) return;
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="tour-scrim" role="presentation">
      <div
        ref={dialogRef}
        className="guided-tour glass-surface"
        role="dialog"
        aria-modal="true"
        aria-label="Descubrir JMDCore"
        aria-describedby="guided-tour-description"
        tabIndex={-1}
        onKeyDown={keepFocusInDialog}
      >
        <header className="guided-tour__chrome">
          <span><Compass size={15} aria-hidden="true" /> Descubrir JMDCore</span>
          <button type="button" aria-label="Cerrar visita" onClick={closeTour}>
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="guided-tour__content" key={step.id}>
          <p className="app-eyebrow">{step.eyebrow}</p>
          <h2>{step.title}</h2>
          <p id="guided-tour-description">{step.description}</p>
          {finalStep ? (
            <a className="guided-tour__contact" href={`mailto:${portfolioContent.contact.email}`}>
              <Mail size={16} aria-hidden="true" /> Escribir a José Miguel
            </a>
          ) : null}
        </div>

        <footer className="guided-tour__footer">
          <div className="guided-tour__progress" aria-label={`Paso ${stepIndex + 1} de ${TOUR_STEPS.length}`}>
            {TOUR_STEPS.map((tourStep, index) => (
              <span key={tourStep.id} data-active={index === stepIndex ? 'true' : undefined} />
            ))}
          </div>
          <div className="guided-tour__actions">
            {stepIndex > 0 ? (
              <button type="button" onClick={() => setStepIndex((current) => current - 1)}>
                <ChevronLeft size={15} aria-hidden="true" /> Anterior
              </button>
            ) : <span />}
            <button
              className="guided-tour__primary"
              type="button"
              onClick={finalStep ? closeTour : () => setStepIndex((current) => current + 1)}
            >
              {finalStep ? 'Finalizar' : 'Siguiente'}
              {!finalStep ? <ChevronRight size={15} aria-hidden="true" /> : null}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
