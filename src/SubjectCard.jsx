import React from 'react';

function SubjectCard({ subject, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{subject.name}</h3>
        <span className="status-badge">{subject.status}</span>
      </div>
      <div className="card-body">
        <p><strong>Goal:</strong> {subject.goal}</p>
      </div>
      <button className="delete-btn" onClick={() => onDelete(subject.id)}>
        Remove Subject
      </button>
    </div>
  );
}

export default SubjectCard;