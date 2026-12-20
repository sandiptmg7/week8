// ==============================================================
// To-Do web app - starter
// CSE 230 Lesson 8 - handed out in Class 2
//
// src/pages/LoginPage.jsx - the login and signup form.
// Handed out: you do not type it. It uses useAuth() from
// src/AuthContext.jsx, which you write in Class 2, so it is not
// shown until App.jsx routes to it.
// ==============================================================

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../AuthContext.jsx';
import Notice from '../components/Notice.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.target);
    try {
      await login(form.get('email'), form.get('password'), isNew);
      navigate(location.state?.from ?? '/', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="narrow">
      <h1>{isNew ? 'Create an account' : 'Log in'}</h1>
      <Notice message={error} onClose={() => setError('')} />
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" minLength={8} required
          autoComplete={isNew ? 'new-password' : 'current-password'} />
        <button type="submit">{isNew ? 'Sign up' : 'Log in'}</button>
      </form>
      <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'I have an account' : 'I need an account'}
      </button>
    </main>
  );
}
