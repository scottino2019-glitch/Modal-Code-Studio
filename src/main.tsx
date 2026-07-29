import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress benign ResizeObserver errors triggered by Monaco Editor or dynamic iframe resizing
window.addEventListener('error', (event) => {
  if (
    event.message?.includes('ResizeObserver loop') ||
    event.message?.includes('undelivered notifications')
  ) {
    event.stopImmediatePropagation();
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

