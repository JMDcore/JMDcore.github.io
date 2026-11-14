import { Mail, Send } from 'lucide-react';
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
  const validEmail = EMAIL_PATTERN.test(deliveryEmail.trim());

  function requestCv(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validEmail) return;
    window.open(cvRequestHref(deliveryEmail.trim()), '_self');
  }

  return (
    <aside className="desktop-contact-widget glass-surface" role="region" aria-label="Contacto y CV">
      <header className="desktop-contact-widget__status">
        <span>AHORA MISMO</span>
        <small>DISPONIBLE</small>
      </header>
      <strong>Construyendo productos y terminando el grado.</strong>

      <div className="desktop-contact-widget__cv">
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
    </aside>
  );
}
