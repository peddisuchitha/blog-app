import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
/*
⚙️ What Strict Mode Does in Development

When StrictMode is on:
React renders your component once normally.
Then it re-renders and re-mounts it immediately — to check if any side effects happen twice.
This helps you find side effects that shouldn’t happen during rendering.
*/