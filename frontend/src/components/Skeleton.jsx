// ==============================================================
// To-Do web app - starter
// CSE 230 Lesson 8 - handed out in Class 2
//
// src/components/Skeleton.jsx - grey placeholder cards while a list loads.
// Handed out: you do not type it.
// ==============================================================

export default function Skeleton({ count = 3 }) {
  return (
    <ul className="cards" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="card skeleton" />
      ))}
    </ul>
  );
}
