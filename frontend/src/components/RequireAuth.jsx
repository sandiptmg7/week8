// ==============================================================
// To-Do web app - Step 02: logging in from React
// CSE 230 Lesson 8 - Class 2
//
// src/components/RequireAuth.jsx - the gate in front of the dashboard.
// New in this step: the whole file. A convenience, not security: the server
// still checks every request.
// ==============================================================

import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../AuthContext.jsx';

export default function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}