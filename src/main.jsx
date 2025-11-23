/**
 * MAIN ENTRY POINT
 * 
 * This is where React application starts. We import React, ReactDOM,
 * and our root App component, then render it into the DOM.
 * 
 * Key Concepts:
 * - ReactDOM.createRoot: Modern React 18+ rendering API
 * - StrictMode: Development tool that highlights potential problems
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/App.css';

// StrictMode helps identify:
// - Components with unsafe lifecycles
// - Legacy string ref API usage
// - Unexpected side effects
// Note: StrictMode renders components twice in development to detect issues
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
