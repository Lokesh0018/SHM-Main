import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted variable fonts (one file per family covers every weight; served from our own origin)
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import './index.css'
import App from './App.tsx'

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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
