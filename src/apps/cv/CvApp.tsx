import { Download, FileClock } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';
import { isOptionalResourceAvailable } from '../../lib/optional-resource';

export function CvApp() {
  const available = isOptionalResourceAvailable(portfolioContent.cv);

  return (
    <article className="cv-app">
      <FileClock size={46} strokeWidth={1.3} aria-hidden="true" />
      <p className="app-eyebrow">CURRÍCULUM</p>
      <h1>La versión web es la fuente principal.</h1>
      <p>El CV descargable todavía no está publicado. Se activará cuando exista un documento real y revisado.</p>
      {available ? (
        <a className="cv-app__download" href={portfolioContent.cv.downloadUrl} download>
          <Download size={17} aria-hidden="true" /> Descargar CV
        </a>
      ) : (
        <button type="button" disabled aria-label="Descargar CV">
          <Download size={17} aria-hidden="true" /> Descargar CV
        </button>
      )}
    </article>
  );
}
