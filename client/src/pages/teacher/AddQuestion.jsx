import React, { useState } from 'react';

const AddQuestion = () => {
  const [questionText, setQuestionText] = useState('');
  const [year, setYear] = useState('1st Year');
  const [subject, setSubject] = useState('');
  const [co, setCO] = useState('');
  const [marks, setMarks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newQuestion = {
      id: Date.now(), // Unique ID for each question
      questionText,
      year,
      subject,
      co,
      marks,
    };

    // Get existing questions from localStorage
    const existingQuestions = JSON.parse(localStorage.getItem('questions')) || [];

    // Add new question
    existingQuestions.push(newQuestion);

    // Save to localStorage
    localStorage.setItem('questions', JSON.stringify(existingQuestions));

    alert('✅ Question added successfully!');

    // Reset form
    setQuestionText('');
    setYear('1st Year');
    setSubject('');
    setCO('');
    setMarks('');
  };

  return (
    <div style={{
      padding: '30px',
      maxWidth: '600px',
      margin: 'auto',
      background: '#f9f9f9',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center' }}>Add a Question</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <label>
          <strong>Question:</strong>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            required
            rows={4}
            placeholder="Enter the question text here"
          />
        </label>

        <label>
          <strong>Year:</strong>
          <select value={year} onChange={(e) => setYear(e.target.value)} required>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </label>

        <label>
          <strong>Subject:</strong>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="e.g., DBMS"
          />
        </label>

        <label>
          <strong>CO (Course Outcome):</strong>
          <input
            type="text"
            value={co}
            onChange={(e) => setCO(e.target.value)}
            required
            placeholder="e.g., CO3"
          />
        </label>

        <label>
          <strong>Marks:</strong>
          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            required
            placeholder="e.g., 10"
          />
        </label>

        <button type="submit" style={{
          padding: '10px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          borderRadius: '5px'
        }}>
          ➕ Add Question
        </button>
        <button type="submit" style={{
          padding: '10px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          borderRadius: '5px'
        }}>
          ➕ Add Question BY OCR
        </button>
        <button type="submit" style={{
          padding: '10px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          borderRadius: '5px'
        }}>
          ➕ Add Question BY Voice
        </button>
      </form>
    </div>
  );
};

export default AddQuestion;
