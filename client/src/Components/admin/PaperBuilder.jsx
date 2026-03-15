// components/admin/PaperBuilder.jsx
import React from 'react';
import { useDrop } from 'react-dnd';

const PaperBuilder = ({ questions, onDrop, onRemove }) => {
  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: 'QUESTION',
    drop: (item) => {
      onDrop(item);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const totalMarks = questions.reduce((total, q) => total + parseInt(q.marks || 0), 0);

  return (
    <div
      ref={dropRef}
      style={{
        minHeight: "300px",
        border: "2px dashed #444",
        padding: "10px",
        backgroundColor: isOver ? "#e6f7ff" : "#f5f5f5",
        borderRadius: "5px"
      }}
    >
      {questions.length === 0 && <p>Drag questions here to build your paper...</p>}
      
      {questions.map((q) => (
        <div key={q.id} style={{
          border: "1px solid #444",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "5px",
          backgroundColor: "#fff"
        }}>
          <p><strong>Q:</strong> {q.questionText}</p>
          <p><strong>Marks:</strong> {q.marks}</p>
          <p><strong>CO:</strong> {q.co}</p>
          <p><strong>Year:</strong> {q.year}</p>
          <p><strong>Subject:</strong> {q.subject}</p>
          <button onClick={() => onRemove(q.id)} style={{
            backgroundColor: "#f44336",
            color: "#fff",
            border: "none",
            padding: "5px 10px",
            borderRadius: "3px",
            cursor: "pointer"
          }}>Remove</button>
        </div>
      ))}

      <hr />
      <p><strong>Total Marks:</strong> {totalMarks}</p>
    </div>
  );
};

export default PaperBuilder;
