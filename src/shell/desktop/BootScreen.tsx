import { useEffect } from 'react';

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
      <div className="boot-screen__mark" aria-hidden="true">
        JM
      </div>
      <p>Iniciando JMDCore OS</p>
      <div className="boot-screen__progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
