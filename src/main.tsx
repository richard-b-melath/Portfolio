import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

declare global {
  interface Window {
    /** Set by the opening screen in index.html; missing on pages without one. */
    loaderReady?: Promise<unknown>;
  }
}

const start = () => {
  createRoot(document.getElementById("root")!).render(<App />);

  const loader = document.getElementById('loader');
  if (!loader) return;

  // Let the page draw behind the doors, then open them
  setTimeout(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    loader.classList.add('is-open');
    setTimeout(() => loader.remove(), 900);
  }, 60);
};

if (window.loaderReady) window.loaderReady.then(start);
else start();
