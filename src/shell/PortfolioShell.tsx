import { useEffect, useState } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { PortfolioRouter } from '../routing/PortfolioRouter';
import { BootScreen } from './desktop/BootScreen';
import { DesktopShell } from './desktop/DesktopShell';

const BOOT_SEEN_KEY = 'jmdcore-os:boot-seen';

function shouldShowBoot(reducedMotion: boolean) {
  if (reducedMotion || typeof window === 'undefined') {
    return false;
  }

  try {
    return window.sessionStorage.getItem(BOOT_SEEN_KEY) !== 'true';
  } catch {
    return true;
  }
}

export function PortfolioShell() {
  const reducedMotion = useReducedMotionPreference();
  const [booting, setBooting] = useState(() => shouldShowBoot(reducedMotion));

  useEffect(() => {
    if (reducedMotion) {
      setBooting(false);
    }
  }, [reducedMotion]);

  function completeBoot() {
    try {
      window.sessionStorage.setItem(BOOT_SEEN_KEY, 'true');
    } catch {
      // Session storage is an enhancement, never a prerequisite.
    }
    setBooting(false);
  }

  return (
    <PortfolioRouter>
      <DesktopShell />
      {booting ? <BootScreen onComplete={completeBoot} /> : null}
    </PortfolioRouter>
  );
}
