import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const hostElement = document.getElementById('root')!;
const host = createRoot(hostElement);
host.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
