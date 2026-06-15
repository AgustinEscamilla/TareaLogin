import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// maestro funciona asi yo arranco todo el proyecto y le puse los estilos globales
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);