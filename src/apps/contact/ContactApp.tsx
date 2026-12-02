import { BriefcaseBusiness, Code2, ExternalLink, Mail } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';

export function ContactApp() {
  const { contact } = portfolioContent;

  return (
    <article className="os-app contact-app">
      <header role="group">
        <h1>Contacto</h1>
      </header>
      <div className="contact-app__actions">
        <a
          className="contact-action contact-action--primary"
          href={`mailto:${contact.email}`}
          aria-label="Enviar un correo"
        >
          <Mail size={22} /><span><strong>Enviar un correo</strong><small>{contact.email}</small></span>
          <ExternalLink size={15} />
        </a>
        <a
          className="contact-action"
          href={contact.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <BriefcaseBusiness size={22} /><span><strong>LinkedIn</strong><small>linkedin.com/in/jmdcore</small></span>
          <ExternalLink size={15} />
        </a>
        <a
          className="contact-action"
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Code2 size={22} /><span><strong>GitHub</strong><small>github.com/JMDcore</small></span>
          <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}
