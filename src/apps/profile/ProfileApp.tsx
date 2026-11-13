import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  GraduationCap,
  Landmark,
  Layers3,
  Mail,
  ServerCog,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow,
} from 'lucide-react';
import profilePhoto from '../../assets/jose-miguel-diaz-profile.png';
import { portfolioContent } from '../../content/portfolio';

type ProfileSectionId = 'profile-summary' | 'profile-focus' | 'profile-status';

const focusIcons = [Sparkles, Workflow, Boxes, ServerCog, ShieldCheck];

export function ProfileApp() {
  const { profile, contact } = portfolioContent;
  const [activeSection, setActiveSection] = useState<ProfileSectionId>('profile-summary');

  const showSection = (sectionId: ProfileSectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="os-app profile-app">
      <div className="profile-app__layout">
        <aside className="profile-app__sidebar">
          <div className="profile-app__person">
            <div className="profile-app__portrait">
              <span aria-hidden="true">JM</span>
              <img
                src={profilePhoto}
                alt={profile.name}
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
            </div>
            <div>
              <h1>{profile.name}</h1>
              <p>JMDCore · Perfil técnico</p>
              <span className="profile-app__person-status">
                <span aria-hidden="true" /> Disponible
              </span>
            </div>
          </div>

          <nav className="profile-app__navigation" aria-label="Secciones del perfil">
            <button
              className={activeSection === 'profile-summary' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-summary' ? 'location' : undefined}
              onClick={() => showSection('profile-summary')}
            >
              <UserRound size={15} aria-hidden="true" />
              Resumen
            </button>
            <button
              className={activeSection === 'profile-focus' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-focus' ? 'location' : undefined}
              onClick={() => showSection('profile-focus')}
            >
              <Layers3 size={15} aria-hidden="true" />
              Áreas de enfoque
            </button>
            <button
              className={activeSection === 'profile-status' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-status' ? 'location' : undefined}
              onClick={() => showSection('profile-status')}
            >
              <Activity size={15} aria-hidden="true" />
              Estado actual
            </button>
          </nav>

          <div className="profile-app__sidebar-footer">
            <p>{profile.university}</p>
            <div className="profile-app__links" aria-label="Enlaces profesionales">
              <a href={contact.github} target="_blank" rel="noreferrer">
                <Code2 size={15} /> GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={15} /> LinkedIn
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail size={15} /> Correo
              </a>
            </div>
          </div>
        </aside>

        <main className="profile-app__main" id="profile-summary">
          <header className="profile-app__intro">
            <div className="profile-app__intro-meta">
              <p className="profile-app__role">Perfil profesional · JMDCore</p>
              <p className="profile-app__availability">
                <span aria-hidden="true" /> Disponible para oportunidades
              </p>
            </div>
            <h2>{profile.headline}</h2>
            <p className="profile-app__summary">{profile.summary}</p>
            <div className="profile-app__actions" aria-label="Acciones del perfil">
              <a
                className="profile-app__action profile-app__action--primary"
                href={`mailto:${contact.email}`}
              >
                <Mail size={15} aria-hidden="true" /> Contactar
              </a>
              <a
                className="profile-app__action"
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Ver LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </header>

          <section
            className="profile-app__record"
            aria-labelledby="profile-record-heading"
          >
            <div className="profile-app__section-heading">
              <div>
                <p className="profile-app__eyebrow">Datos profesionales</p>
                <h3 id="profile-record-heading">Ficha profesional</h3>
              </div>
              <span>Actualidad</span>
            </div>
            <dl className="profile-app__record-list">
              <div>
                <dt>
                  <GraduationCap size={17} aria-hidden="true" /> Formación
                </dt>
                <dd>Fase final del Grado en Ingeniería Informática</dd>
              </div>
              <div>
                <dt>
                  <Landmark size={17} aria-hidden="true" /> Institución
                </dt>
                <dd>{profile.university}</dd>
              </div>
              <div>
                <dt>
                  <Sparkles size={17} aria-hidden="true" /> Especialización
                </dt>
                <dd>{profile.role}</dd>
              </div>
              <div>
                <dt>
                  <CheckCircle2 size={17} aria-hidden="true" /> Disponibilidad
                </dt>
                <dd>Oportunidades junior, prácticas y colaboraciones</dd>
              </div>
            </dl>
          </section>

          <div className="profile-app__details">
            <section id="profile-focus" aria-labelledby="profile-focus-heading">
              <div className="profile-app__section-heading profile-app__section-heading--plain">
                <div>
                  <p className="profile-app__eyebrow">Especialización</p>
                  <h3 id="profile-focus-heading">Áreas de enfoque</h3>
                </div>
                <span>{String(profile.focus.length).padStart(2, '0')} áreas</span>
              </div>
              <ul className="profile-app__focus-list" aria-label="Áreas de especialización">
                {profile.focus.map((item, index) => {
                  const FocusIcon = focusIcons[index] ?? Code2;

                  return (
                    <li key={item}>
                      <span className="profile-app__focus-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="profile-app__focus-icon" aria-hidden="true">
                        <FocusIcon size={17} />
                      </span>
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section
              className="profile-app__status-panel"
              id="profile-status"
              aria-labelledby="profile-status-heading"
            >
              <p className="profile-app__eyebrow">Ahora mismo</p>
              <div className="profile-app__status-heading">
                <h3 id="profile-status-heading">Estado actual</h3>
                <span>
                  <span aria-hidden="true" /> Disponible
                </span>
              </div>
              <p className="profile-app__status">{profile.currentStatus}</p>
              <blockquote>{profile.quote}</blockquote>
            </section>
          </div>
        </main>
      </div>
    </article>
  );
}
