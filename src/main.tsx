import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted variable fonts, Latin only (see fonts.css)
import './fonts.css'
import './index.css'
import App from './App.tsx'
import { router } from './router/AppRouter'

// Disable automatic browser scroll restoration on refresh so page always starts at top
if (typeof window !== 'undefined') {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
}

// Landing on the home page: start fetching its (lazy) chunk right away, in parallel with React booting
if (typeof window !== 'undefined' && window.location.pathname === '/') {
  void import('./pages/Home');
}

const rootEl = document.getElementById('root')!;

const render = () => {
  rootEl.removeAttribute('data-prerendered');
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

// Pages are pre-rendered to HTML at build time (scripts/prerender.mjs). Wait until the router has
// loaded the current page's code, so React swaps in the same page instead of flashing a loader.
if (rootEl.hasAttribute('data-prerendered') && !router.state.initialized) {
  const unsubscribe = router.subscribe((state) => {
    if (state.initialized) {
      unsubscribe();
      render();
    }
  });
} else {
  render();
}
