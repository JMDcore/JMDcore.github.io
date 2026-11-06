import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './app.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('No se encontró el nodo raíz de JMDCore OS.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
