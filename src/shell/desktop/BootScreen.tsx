import { useEffect } from 'react';
import { BrandMark } from '../../design-system/BrandMark';

interface BootScreenProps {
  onComplete(): void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onComplete, 760);
    return () => window.clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className="boot-screen" role="status" aria-live="polite">
      <BrandMark variant="symbol" className="boot-screen__mark" />
      <p>Iniciando JMDCore OS</p>
      <div className="boot-screen__progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
