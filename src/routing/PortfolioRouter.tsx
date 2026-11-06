import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import { useWindowStore } from '../window-manager/store';
import { parsePortfolioHash, type PortfolioRoute } from './portfolio-route';

const PortfolioRouteContext = createContext<PortfolioRoute>({ kind: 'home' });

export function usePortfolioRoute() {
  return useContext(PortfolioRouteContext);
}

export function PortfolioRouter({ children }: PropsWithChildren) {
  const dispatch = useWindowStore((state) => state.dispatch);
  const [route, setRoute] = useState<PortfolioRoute>(() =>
    parsePortfolioHash(window.location.hash),
  );

  useEffect(() => {
    const synchronize = () => {
      const nextRoute = parsePortfolioHash(window.location.hash);
      setRoute(nextRoute);
      if (nextRoute.kind === 'app') {
        dispatch({ type: 'open', appId: nextRoute.appId });
      } else if (nextRoute.kind === 'project') {
        dispatch({ type: 'open', appId: 'projects' });
      } else {
        dispatch({ type: 'focus', windowId: 'window-profile' });
      }
    };

    synchronize();
    window.addEventListener('hashchange', synchronize);
    window.addEventListener('popstate', synchronize);
    return () => {
      window.removeEventListener('hashchange', synchronize);
      window.removeEventListener('popstate', synchronize);
    };
  }, [dispatch]);

  return (
    <PortfolioRouteContext.Provider value={route}>
      {children}
    </PortfolioRouteContext.Provider>
  );
}
