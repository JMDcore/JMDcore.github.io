import { useState } from 'react';
import { BriefcaseBusiness, Code2, Mail } from 'lucide-react';
import profilePhoto from '../../assets/jose-miguel-diaz-profile.png';
import { portfolioContent } from '../../content/portfolio';

type ProfileSectionId = 'profile-summary' | 'profile-focus' | 'profile-status';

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
            </div>
          </div>

          <nav className="profile-app__navigation" aria-label="Secciones del perfil">
            <button
              className={activeSection === 'profile-summary' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-summary' ? 'location' : undefined}
              onClick={() => showSection('profile-summary')}
            >
              Resumen
            </button>
            <button
              className={activeSection === 'profile-focus' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-focus' ? 'location' : undefined}
              onClick={() => showSection('profile-focus')}
            >
              Áreas de enfoque
            </button>
            <button
              className={activeSection === 'profile-status' ? 'is-active' : undefined}
              type="button"
              aria-current={activeSection === 'profile-status' ? 'location' : undefined}
              onClick={() => showSection('profile-status')}
            >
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
            <p className="profile-app__role">{profile.role}</p>
            <h2>{profile.headline}</h2>
            <p className="profile-app__summary">{profile.summary}</p>
          </header>

          <div className="profile-app__details">
            <section id="profile-focus" aria-labelledby="profile-focus-heading">
              <p className="profile-app__label" id="profile-focus-heading">
                Áreas de enfoque
              </p>
              <ul className="profile-app__focus-list">
                {profile.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="profile-status" aria-labelledby="profile-status-heading">
              <p className="profile-app__label" id="profile-status-heading">
                Estado actual
              </p>
              <p className="profile-app__status">{profile.currentStatus}</p>
              <p className="profile-app__availability">
                <span aria-hidden="true" /> Disponible
              </p>
            </section>
          </div>
        </main>
      </div>
    </article>
  );
}
