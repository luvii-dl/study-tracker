import React from 'react';
import SubjectCard from './SubjectCard';

function SubjectList({ subjects, onDelete }) {
  return (
    <div className="card-grid">
      {subjects.length === 0 && <p>No subjects yet. Start by adding one above!</p>}
      {subjects.map((sub) => (
        <SubjectCard key={sub.id} subject={sub} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default SubjectList;