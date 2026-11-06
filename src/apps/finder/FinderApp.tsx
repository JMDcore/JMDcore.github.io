import { FileBadge, Folder, UserRound } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';
import { navigateToRoute, type PortfolioRoute } from '../../routing/portfolio-route';
import { useWindowStore } from '../../window-manager/store';

const nodes: Array<{ label: string; detail: string; route: PortfolioRoute; icon: typeof Folder }> = [
  { label: 'Perfil', detail: 'Identidad y capacidades', route: { kind: 'app', appId: 'profile' }, icon: UserRound },
  { label: 'Proyectos', detail: `${portfolioContent.projects.length} proyectos`, route: { kind: 'app', appId: 'projects' }, icon: Folder },
  { label: 'Academy', detail: `${portfolioContent.credentials.length} credencial verificada`, route: { kind: 'app', appId: 'academy' }, icon: FileBadge },
  { label: 'Timeline', detail: `${portfolioContent.timeline.length} hitos`, route: { kind: 'app', appId: 'timeline' }, icon: Folder },
  { label: 'Contacto', detail: 'Canales profesionales', route: { kind: 'app', appId: 'contact' }, icon: Folder },
];

export function FinderApp() {
  const dispatch = useWindowStore((state) => state.dispatch);

  function open(route: PortfolioRoute) {
    if (route.kind === 'app') dispatch({ type: 'open', appId: route.appId });
    navigateToRoute(route);
  }

  return (
    <div className="finder-app">
      <aside>
        <span>Favoritos</span>
        <strong>JMDCore</strong>
        <small>Portfolio virtual</small>
      </aside>
      <section>
        <header role="group">
          <p className="app-eyebrow">FINDER</p>
          <h1>JMDCore</h1>
          <small>Contenido público del portfolio · solo lectura</small>
        </header>
        <div className="finder-app__grid" role="tree" aria-label="Contenido virtual">
          {nodes.map(({ label, detail, route, icon: Icon }) => (
            <button type="button" role="treeitem" aria-label={`${label} · ${detail}`} key={label} onClick={() => open(route)}>
              <Icon size={34} strokeWidth={1.45} aria-hidden="true" />
              <strong>{label}</strong>
              <small>{detail}</small>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
