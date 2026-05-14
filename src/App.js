import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import SubjectForm from './components/SubjectForm';
import SubjectList from './components/SubjectList';
import './App.css'; // We will add styles here later


function App() {
  const [subjects, setSubjects] = useState([]);

  // Function to add a new card
  const addSubject = (name, goal) => {
    const newSubject = { 
      id: Date.now(), 
      name: name, 
      goal: goal, 
      status: 'In Progress' 
    };
    setSubjects([...subjects, newSubject]);
  };

  // Function to remove a card
  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Study Tracker</h1>
      <SubjectForm onAdd={addSubject} />
      <SubjectList subjects={subjects} onDelete={deleteSubject} />
    </div>
  );
}

export default App;