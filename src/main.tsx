import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initializeVisualPreferences } from './apps/settings/preferences';
import './app.css';

initializeVisualPreferences();
if (
  typeof CSS !== 'undefined' &&
  !CSS.supports('backdrop-filter', 'blur(1px)')
) {
  document.documentElement.classList.add('no-backdrop-filter');
}

const root = document.getElementById('root');

if (!root) {
  throw new Error('No se encontró el nodo raíz de JMDCore OS.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
