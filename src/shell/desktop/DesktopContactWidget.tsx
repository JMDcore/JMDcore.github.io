import { ChevronDown, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { portfolioContent } from '../../content/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cvRequestHref(deliveryEmail: string) {
  const subject = encodeURIComponent('Solicitud de CV técnico');
  const body = encodeURIComponent(
    `Hola José Miguel,\n\nMe gustaría recibir tu CV técnico en esta dirección: ${deliveryEmail}\n\nGracias.`,
  );
  return `mailto:${portfolioContent.contact.email}?subject=${subject}&body=${body}`;
}

export function DesktopContactWidget() {
  const [deliveryEmail, setDeliveryEmail] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const validEmail = EMAIL_PATTERN.test(deliveryEmail.trim());

  function requestCv(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validEmail) return;
    window.open(cvRequestHref(deliveryEmail.trim()), '_self');
  }

  return (
    <aside
      className={`desktop-contact-widget glass-surface ${collapsed ? 'is-collapsed' : ''}`}
      role="region"
      aria-label="Contacto y CV"
    >
      <header className="desktop-contact-widget__chrome">
        <span><Mail size={14} aria-hidden="true" />CV por correo</span>
        <button
          type="button"
          aria-controls="desktop-cv-panel"
          aria-expanded={!collapsed}
          aria-label={`${collapsed ? 'Expandir' : 'Contraer'} solicitud de CV`}
          onClick={() => setCollapsed((current) => !current)}
        >
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </header>

      {!collapsed ? (
        <div className="desktop-contact-widget__cv" id="desktop-cv-panel">
          <code>jmdcore:~$ cv --mail</code>
          <h2>Recibir el CV por correo</h2>
          <p>Prepara una solicitud con la dirección en la que quieres recibirlo.</p>
          <form onSubmit={requestCv}>
            <label htmlFor="desktop-cv-email">Correo para recibir el CV</label>
            <div className="desktop-contact-widget__field">
              <Mail size={14} aria-hidden="true" />
              <input
                id="desktop-cv-email"
                type="email"
                value={deliveryEmail}
                onChange={(event) => setDeliveryEmail(event.target.value)}
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
              />
              <button type="submit" disabled={!validEmail} aria-label="Solicitar CV">
                <Send size={14} aria-hidden="true" />
              </button>
            </div>
          </form>
          <a href={`mailto:${portfolioContent.contact.email}`}>{portfolioContent.contact.email}</a>
        </div>
      ) : null}
    </aside>
  );
}
