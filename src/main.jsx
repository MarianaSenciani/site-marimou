import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'lenis/dist/lenis.css';
import './portfolio/portfolio.css';
import './portfolio/experience.css';
import './portfolio/experience-refinements.css';
import './portfolio/experience-polish.css';
import '../Design System/src/tokens.css';
import '../Design System/src/icon-animations.css';
import './portfolio/site-header.css';
import './portfolio/ds-icons.css';
import './portfolio/ds-typography.css';
import './portfolio/ds-layout.css';
import './portfolio/ds-light.css';
import './lib/posthog.js';
import App from './App.jsx';

// Marca que o JS está ativo: habilita os estados iniciais escondidos das animações.
// Se este script não rodar, o conteúdo fica visível normalmente.
document.documentElement.classList.remove('gsap-enabled');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
