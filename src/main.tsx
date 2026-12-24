import './sentry';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

// Rollback rehearsal (ADR-0056): fails on the live site only. Reverted right after.
if (location.hostname === 'jaetill.github.io') throw new Error('rollback rehearsal');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
