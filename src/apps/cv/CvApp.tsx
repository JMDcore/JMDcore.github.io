import {
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import profilePhoto from '../../assets/jose-miguel-diaz-profile.png';
import { portfolioContent } from '../../content/portfolio';
import { isOptionalResourceAvailable } from '../../lib/optional-resource';

export function CvApp() {
  const cv = portfolioContent.cv;
  const available = isOptionalResourceAvailable(cv);

  return (
    <article className="cv-app">
      <header className="cv-app__toolbar" aria-label="Controles del CV">
        <div className="cv-app__file-state">
          <FileText size={17} aria-hidden="true" />
          <span>
            <strong>CV técnico</strong>
            <small>1 página · PDF {available ? 'verificado' : 'en preparación'}</small>
          </span>
        </div>
        <div className="cv-app__actions">
          {available ? (
            <>
              <a href={cv.downloadUrl} target="_blank" rel="noreferrer">Abrir PDF</a>
              <a className="cv-app__download" href={cv.downloadUrl} download>
                <Download size={15} aria-hidden="true" /> Descargar CV
              </a>
            </>
          ) : (
            <button type="button" disabled aria-label="Descargar CV">
              <Download size={15} aria-hidden="true" /> Descargar CV
            </button>
          )}
        </div>
      </header>

      <div className="cv-app__stage">
        <section className="cv-sheet" role="document" aria-label={`Currículum de ${cv.name}`}>
          <header className="cv-sheet__header">
            <img src={profilePhoto} alt={`Fotografía de ${cv.name}`} />
            <div className="cv-sheet__identity">
              <p>JMDCORE · PERFIL TÉCNICO</p>
              <h1>{cv.name}</h1>
              <strong>{cv.title}</strong>
              <span><MapPin size={14} aria-hidden="true" /> {cv.location}</span>
            </div>
            <nav className="cv-sheet__contact" aria-label="Contacto profesional">
              <a href={`mailto:${cv.contact.email}`}><Mail size={14} aria-hidden="true" /> Correo</a>
              <a href={cv.contact.github} target="_blank" rel="noreferrer"><Code2 size={14} aria-hidden="true" /> GitHub</a>
              <a href={cv.contact.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={14} aria-hidden="true" /> LinkedIn</a>
            </nav>
          </header>

          <section className="cv-sheet__profile" aria-labelledby="cv-profile-title">
            <p id="cv-profile-title">PERFIL</p>
            <strong>{cv.summary}</strong>
          </section>

          <div className="cv-sheet__body">
            <main className="cv-sheet__projects">
              <div className="cv-sheet__section-title">
                <p>TRABAJO SELECCIONADO</p>
                <h2>Proyectos seleccionados</h2>
              </div>
              <div className="cv-sheet__project-list">
                {cv.projects.map((project) => (
                  <article className="cv-sheet__project" data-featured={project.featured} key={project.id}>
                    <div>
                      <p>{project.label}</p>
                      <a href={project.url} target="_blank" rel="noreferrer"><h3>{project.name}</h3></a>
                    </div>
                    <p>{project.summary}</p>
                    <ul aria-label={`Tecnologías de ${project.name}`}>
                      {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </main>

            <aside className="cv-sheet__sidebar">
              <section aria-labelledby="cv-stack-title">
                <div className="cv-sheet__section-title">
                  <p>CAPACIDADES</p>
                  <h2 id="cv-stack-title">Stack técnico</h2>
                </div>
                <div className="cv-sheet__skills">
                  {cv.skillGroups.map((group) => (
                    <div key={group.title}>
                      <h3>{group.title}</h3>
                      <p>{group.items.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="cv-sheet__record" aria-labelledby="cv-education-title">
                <GraduationCap size={20} aria-hidden="true" />
                <div>
                  <p>FORMACIÓN</p>
                  <h2 id="cv-education-title">{cv.education.title}</h2>
                  <span>{cv.education.institution} · {cv.education.status}</span>
                </div>
              </section>

              <section className="cv-sheet__record" aria-labelledby="cv-credential-title">
                <BadgeCheck size={20} aria-hidden="true" />
                <div>
                  <p>CREDENCIAL VERIFICADA</p>
                  <h2 id="cv-credential-title">{cv.credential.title}</h2>
                  <a href={cv.credential.url} target="_blank" rel="noreferrer">{cv.credential.issuer}</a>
                </div>
              </section>
            </aside>
          </div>

          <footer className="cv-sheet__footer">
            <span>jmdcore.com</span>
            <span>Portfolio verificable · proyectos con repositorio público</span>
          </footer>
        </section>
      </div>
    </article>
  );
}
