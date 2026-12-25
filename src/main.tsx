import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

declare global {
  interface Window {
    /** Set by the opening screen in index.html; missing on pages without one. */
    loaderReady?: Promise<unknown>;
  }
}

const POSITION_KEY = 'scroll-position';
addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem(POSITION_KEY, String(scrollY));
  } catch {
    // Storage blocked: a refresh then starts at the top
  }
});

/** The page is drawn too late for the browser to do this itself. */
const restorePosition = () => {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];

  // Refresh or back: return to the same spot, even if the address still names a section
  if (navigation && navigation.type !== 'navigate') {
    let top = 0;
    try {
      top = Number(sessionStorage.getItem(POSITION_KEY)) || 0;
    } catch {
      // Storage blocked
    }
    scrollTo({ top, behavior: 'instant' });
    return;
  }

  // Someone followed a link to a section
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
};

const start = () => {
  createRoot(document.getElementById("root")!).render(<App />);

  const loader = document.getElementById('loader');
  if (!loader) return;

  // Let the page draw behind the doors, then open them
  setTimeout(() => {
    restorePosition();
    loader.classList.add('is-open');
    setTimeout(() => loader.remove(), 900);
  }, 60);
};

if (window.loaderReady) window.loaderReady.then(start);
else start();
