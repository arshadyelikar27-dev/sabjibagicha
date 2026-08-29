import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { LenisProvider } from './context/LenisContext.jsx';
import './index.css';

// Remove HTML preloader if present once React mounts
const htmlPreloader = document.getElementById('initial-preloader');
if (htmlPreloader) {
  htmlPreloader.classList.add('preloader-fade-out');
  setTimeout(() => {
    htmlPreloader.remove();
  }, 400);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LenisProvider>
      <App />
    </LenisProvider>
  </React.StrictMode>,
);
