import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { preloadCurrentRoute } from './App';
import './fonts.css';
import './index.css';
import './uicons.css';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) {
  const hydrate = () => hydrateRoot(root, <App />);
  // Keep the prerendered page visible while React loads its route module.
  // An early consent update would otherwise replace it with the loading fallback.
  void preloadCurrentRoute(window.location.pathname).then(hydrate, hydrate);
} else {
  createRoot(root).render(<App />);
}
