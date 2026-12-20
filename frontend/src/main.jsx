// ==============================================================
// To-Do web app - starter
// CSE 230 Lesson 8 - handed out in Class 2
//
// src/main.jsx - puts the app on the page, inside the router.
// Class 2 puts AuthProvider round <App />.
// ==============================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './AuthContext.jsx';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
