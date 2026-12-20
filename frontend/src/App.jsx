// ==============================================================
// To-Do web app
// CSE 230 Lesson 8 - Class 2
//
// src/App.jsx - the routes.
// ==============================================================

import { Routes, Route } from 'react-router';
import LoginPage from './pages/LoginPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import RequireAuth from './components/RequireAuth.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <TasksPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
}