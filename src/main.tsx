import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { preloadCurrentRoute } from './App';
import './index.css';
import '@flaticon/flaticon-uicons/css/regular/rounded.css';
import '@flaticon/flaticon-uicons/css/brands/all.css';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) {
  const hydrate = () => hydrateRoot(root, <App />);
  if (window.location.hash) {
    // Let deep links hydrate against the destination before moving the viewport.
    void preloadCurrentRoute(window.location.pathname).then(hydrate, hydrate);
  } else {
    hydrate();
  }
} else {
  createRoot(root).render(<App />);
}
