import React, { useState } from 'react';

function SubjectForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    if (text.trim()) {
      onAdd(text); // Send the text back up to App.js
      setText(''); // Clear the input box
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Enter subject (e.g. Math)" 
      />
      <button type="submit">Add Subject</button>
    </form>
  );
}

export default SubjectForm;