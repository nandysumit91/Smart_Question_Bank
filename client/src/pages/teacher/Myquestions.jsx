import React, { useEffect, useState } from 'react';

const Myquestions = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const storedQuestions = JSON.parse(localStorage.getItem('questions')) || [];
    setQuestions(storedQuestions);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      // Filter out the deleted question
      const updatedQuestions = questions.filter((q) => q.id !== id);
  
      // Update state
      setQuestions(updatedQuestions);
  
      // Update localStorage
      localStorage.setItem("questions", JSON.stringify(updatedQuestions));
    }
  };
  

  return (
    <div style={{ padding: '30px', maxWidth: '900px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center' }}>📋 My Added Questions</h2>

      {questions.length === 0 ? (
        <p>No questions found!</p>
      ) : (
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: '20px',
          backgroundColor: '#f8f8f8'
        }}>
          <thead>
            <tr>
              <th style={cellStyle}>Question</th>
              <th style={cellStyle}>Year</th>
              <th style={cellStyle}>Subject</th>
              <th style={cellStyle}>CO</th>
              <th style={cellStyle}>Marks</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q, index) => (
              <tr key={q.id || index}>
                <td style={cellStyle}>{q.questionText}</td>
                <td style={cellStyle}>{q.year}</td>
                <td style={cellStyle}>{q.subject}</td>
                <td style={cellStyle}>{q.co}</td>
                <td style={cellStyle}>{q.marks}</td>
                <td style={cellStyle}>
                <button 
          onClick={() => handleDelete(q.id)} 
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          ❌ Delete
        </button>
      </td>
                
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const cellStyle = {
  border: '1px solid #ddd',
  padding: '10px',
  textAlign: 'left'
};

export default Myquestions;
