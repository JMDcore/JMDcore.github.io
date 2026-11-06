import { useRef, useState, type FormEvent } from 'react';
import { navigateToRoute } from '../../routing/portfolio-route';
import { useWindowStore } from '../../window-manager/store';
import { executeTerminalCommand } from './commands';

const WELCOME = [
  'JMDCore OS Terminal · entorno de portfolio seguro',
  'Escribe “help” para descubrir los comandos.',
];

export function TerminalApp() {
  const dispatch = useWindowStore((state) => state.dispatch);
  const sessionStartedAt = useRef(Date.now());
  const [input, setInput] = useState('');
  const [lines, setLines] = useState(WELCOME);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!input.trim()) return;
    const command = input;
    const result = executeTerminalCommand(command, {
      now: Date.now(),
      sessionStartedAt: sessionStartedAt.current,
      openApp: (appId) => dispatch({ type: 'open', appId }),
      navigate: navigateToRoute,
    });
    setLines(result.clear ? [] : (current) => [...current, `jmdcore ~ % ${command}`, ...result.lines]);
    setInput('');
  }

  return (
    <div className="terminal-app" aria-label="Terminal segura">
      <div className="terminal-app__output" aria-live="polite">
        {lines.map((line, index) => <div key={`${index}-${line}`}>{line || '\u00a0'}</div>)}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="terminal-command">jmdcore ~ %</label>
        <input
          id="terminal-command"
          value={input}
          autoComplete="off"
          spellCheck="false"
          aria-label="Comando"
          onChange={(event) => setInput(event.target.value)}
          autoFocus
        />
      </form>
    </div>
  );
}
