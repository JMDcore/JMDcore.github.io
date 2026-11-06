import { BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';

export function AcademyApp() {
  return (
    <article className="os-app academy-app">
      <header className="academy-app__header" role="group">
        <p className="app-eyebrow">ACADEMY</p>
        <h1>Formación continua con evidencia verificable.</h1>
        <p>Cada curso y credencial se incorpora cuando existe una fuente pública que lo acredita.</p>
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
          <div><BadgeCheck size={22} /><h2 id="credentials-title">Credenciales verificadas</h2></div>
          <span>{portfolioContent.credentials.length.toString().padStart(2, '0')}</span>
        </div>
        {portfolioContent.credentials.map((credential) => (
          <article className="credential-card" key={credential.id}>
            <div>
              <span className="credential-card__verified">VERIFIED</span>
              <p>{credential.issuer}</p>
            </div>
            <h2>{credential.title}</h2>
            <dl>
              <div><dt>Emisor</dt><dd>{credential.issuer}</dd></div>
              <div><dt>Área</dt><dd>{credential.area}</dd></div>
              <div><dt>Estado</dt><dd>{credential.status}</dd></div>
            </dl>
            <a href={credential.verificationUrl} target="_blank" rel="noreferrer">
              Ver credencial <ExternalLink size={14} />
            </a>
          </article>
        ))}
      </section>
    </article>
  );
}
