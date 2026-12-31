import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import { isDeploySkewError, reloadForFreshDeploy } from './utils/chunkGuard';
import './index.css';

/*
 * Restore a deep link that a static host bounced through public/404.html.
 * That file turns /treatments/osteopathy into /?/treatments/osteopathy so
 * index.html can load; here we put the real address back before React mounts,
 * so the router opens the right page. It runs only when the "/?/" sentinel is
 * present (i.e. after a 404 bounce) and is inert on every normal load and on
 * the clinic's own Node host, which serves index.html for routes directly.
 */
(function restoreDeepLink() {
  const l = window.location;
  if (l.search && l.search.charAt(1) === '/') {
    const decoded = l.search
      .slice(1)
      .split('&')
      .map((part) => part.replace(/~and~/g, '&'))
      .join('?');
    window.history.replaceState(null, '', l.pathname.slice(0, -1) + decoded + l.hash);
  }
})();

/*
 * Vite preloads a page's file in the background as soon as it thinks the
 * visitor is heading there. When a deploy has renamed that file the preload
 * fails here, before React.lazy is ever involved, so lazyWithRetry never sees
 * it. Same recovery: reload once to pick up the current deploy, rationed by
 * the shared budget so a broken server cannot spin the tab.
 */
window.addEventListener('vite:preloadError', (event) => {
  const reason = (event as Event & { payload?: unknown }).payload;
  if (!isDeploySkewError(reason)) return;
  // The full-screen search is an extra: without it the list under the header box
  // answers. Reloading here would throw away what somebody is typing into it.
  if (String((reason as Error | undefined)?.message).includes('SearchSheet-')) return;

  // Stop Vite throwing this into the console as an unhandled error; we are
  // handling it. If the budget is gone we leave it alone and let the normal
  // failure path show the visitor the error card.
  if (reloadForFreshDeploy()) event.preventDefault();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
