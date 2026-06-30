import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { ErrorBoundary } from './app/ErrorBoundary';
import './styles/global.css';

const showGlobalError = () => {
  const fallback = document.getElementById('global-error');
  if (fallback instanceof HTMLElement) fallback.hidden = false;
};

window.addEventListener('error', showGlobalError);
window.addEventListener('unhandledrejection', showGlobalError);

const root = document.getElementById('root');

if (!root) {
  document.body.innerHTML = '<main class="fatal-error"><h1>読み込みに失敗しました</h1><p>ページを再読み込みしてください。</p></main>';
} else {
  createRoot(root).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
