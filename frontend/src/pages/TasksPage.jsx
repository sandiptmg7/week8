// ==============================================================
// To-Do web app - the dashboard
// CSE 230 Lesson 8 - Class 2 pattern, applied to tasks
//
// src/pages/TasksPage.jsx - list, add, edit, complete and delete.
// Every change goes to the API first; the screen is updated with
// what the server answers.
// ==============================================================

import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import Notice from '../components/Notice.jsx';
import Skeleton from '../components/Skeleton.jsx';

export default function TasksPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/tasks')
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function addTask(event) {
    event.preventDefault();
    const formEl = event.target;
    const form = new FormData(formEl);
    const body = { title: form.get('title') };
    // description and dueDate are optional: send them only when filled in.
    if (form.get('description')) body.description = form.get('description');
    if (form.get('dueDate')) body.dueDate = form.get('dueDate');
    try {
      const task = await api('/tasks', { method: 'POST', body });
      setTasks([task, ...tasks]);
      formEl.reset();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleCompleted(task) {
    try {
      const updated = await api(`/tasks/${task._id}`, {
        method: 'PATCH',
        body: { isCompleted: !task.isCompleted },
      });
      setTasks(tasks.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function editTask(task) {
    const title = window.prompt('Title:', task.title);
    if (title === null) return; // Cancel was pressed
    const description = window.prompt('Description:', task.description ?? '');
    if (description === null) return;
    const body = { title: title.trim(), description: description.trim() };
    if (body.title === '') {
      setError('A title is required');
      return;
    }
    try {
      const updated = await api(`/tasks/${task._id}`, { method: 'PATCH', body });
      setTasks(tasks.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  // The task leaves the list only after the server answers with success (204).
  async function removeTask(id) {
    try {
      await api(`/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <header className="bar">
        <h1>My Tasks</h1>
        <span>{user.email}</span>
        <button type="button" onClick={logout}>Log out</button>
      </header>

      <Notice message={error} onClose={() => setError('')} />

      <form className="add" onSubmit={addTask}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required maxLength={100} />
        <label htmlFor="description">Description</label>
        <input id="description" name="description" />
        <label htmlFor="dueDate">Due date</label>
        <input id="dueDate" name="dueDate" type="date" />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <Skeleton />
      ) : (
        <ul className="cards">
          {tasks.map((task) => (
            <li key={task._id} className="card">
              <h2>{task.title}</h2>
              <p>{task.description || 'No description'}</p>
              <p>Due: {task.dueDate ? task.dueDate.slice(0, 10) : 'not set'}</p>
              <p>{task.isCompleted ? 'Completed' : 'Not completed'}</p>
              <button type="button" onClick={() => toggleCompleted(task)}>
                {task.isCompleted ? 'Mark not done' : 'Mark done'}
              </button>
              <button type="button" onClick={() => editTask(task)}>Edit</button>
              <button type="button" onClick={() => removeTask(task._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
