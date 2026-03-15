import React, { useEffect, useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const DraggableQuestion = ({ question, index, moveQuestion }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'QUESTION',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'QUESTION',
    hover: (item) => {
      if (item.index !== index) {
        moveQuestion(item.index, index);
        item.index = index;
      }
    },
  });

  return (
    <div
      ref={(node) => drag(drop(node))}
      style={{
        opacity: isDragging ? 0.5 : 1,
        border: '1px solid #ccc',
        padding: '10px',
        marginBottom: '5px',
        backgroundColor: '#fff',
        borderRadius: '5px',
        cursor: 'move',
      }}
    >
      <strong>{question.subject} - {question.year} - {question.co}</strong>
      <p>{question.question} ({question.marks} marks)</p>
    </div>
  );
};

const ModeratorDashboard = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const savedQuestions = JSON.parse(localStorage.getItem("questions")) || [];
    setQuestions(savedQuestions);
  }, []);

  const moveQuestion = (fromIndex, toIndex) => {
    const updated = [...questions];
    const [movedItem] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, movedItem);
    setQuestions(updated);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ padding: '20px' }}>
        <h2>🛡️ Moderator Dashboard - Drag & Drop Questions</h2>
        <div style={{ marginTop: '20px' }}>
          {questions.map((q, idx) => (
            <DraggableQuestion
              key={q.id}
              question={q}
              index={idx}
              moveQuestion={moveQuestion}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
};

export default ModeratorDashboard;
