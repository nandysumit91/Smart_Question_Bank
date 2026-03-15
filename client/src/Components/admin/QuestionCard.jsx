// components/admin/QuestionCard.jsx
import React from 'react';
import { useDrag } from 'react-dnd';

const QuestionCard = ({ question }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'QUESTION',
    item: question,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "5px",
        backgroundColor: "#fff",
        cursor: "move"
      }}
    >
      <p><strong>Q:</strong> {question.questionText}</p>
      <p><strong>Subject:</strong> {question.subject}</p>
      <p><strong>Year:</strong> {question.year}</p>
      <p><strong>CO:</strong> {question.co}</p>
      <p><strong>Marks:</strong> {question.marks}</p>
    </div>
  );
};

export default QuestionCard;
