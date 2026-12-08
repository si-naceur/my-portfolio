import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import './styles/sections.css';
import './styles/skills.css';
import './styles/projects.css';
import './styles/timeline.css';
import './styles/education.css';
import './styles/contact.css';
import './styles/project-page.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
