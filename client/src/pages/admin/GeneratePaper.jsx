// pages/admin/GeneratePaper.jsx
import React, { useEffect, useState } from 'react';
import QuestionCard from '../../components/admin/QuestionCard';
import PaperBuilder from '../../components/admin/PaperBuilder';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import jsPDF from "jspdf";

const GeneratePaper = () => {
  const [allQuestions, setAllQuestions] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [filters, setFilters] = useState({ subject: '', co: '', marks: '' });

  useEffect(() => {
    const storedQuestions = JSON.parse(localStorage.getItem('questions')) || [];
    setAllQuestions(storedQuestions);
  }, []);

  const handleDrop = (droppedQuestion) => {
    const exists = selectedQuestions.find(q => q.id === droppedQuestion.id);
    if (!exists) {
      setSelectedQuestions(prev => [...prev, droppedQuestion]);
    }
  };

  const handleRemoveFromPaper = (id) => {
    setSelectedQuestions(prev => prev.filter(q => q.id !== id));
  };

  // Generate PDF
  const handleGeneratePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Generated Question Paper", 20, 20);

    let y = 40; // starting Y position
    selectedQuestions.forEach((q, index) => {
      if (y > 270) { // if near bottom of page, add a new page
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.text(
        `${index + 1}. (${q.year || "NA"} - ${q.subject} - ${q.co} - ${q.marks} Marks)`,
        20,
        y
      );
      y += 8;

      doc.setFontSize(11);
      const splitText = doc.splitTextToSize(q.questionText, 170); // wrap text
doc.text(splitText, 30, y);

      y += splitText.length * 7 + 5; // move down
    });

    doc.save("Question_Paper.pdf");
  };

  // Filter logic
  const filteredQuestions = allQuestions.filter((q) => {
    return (
      (filters.subject === '' || q.subject === filters.subject) &&
      (filters.co === '' || q.co === filters.co) &&
      (filters.marks === '' || q.marks.toString() === filters.marks)
    );
  });

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ display: "flex", gap: "30px", padding: "20px" }}>
        
        {/* All Questions Section */}
        <div style={{ flex: 1 }}>
          <h2>All Questions</h2>

          {/* Filter Section */}
          <div style={{ marginBottom: "15px" }}>
            <select
              value={filters.subject}
              onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
            >
              <option value="">All Subjects</option>
              <option value="DBMS">DBMS</option>
              <option value="Operating System">OS</option>
              <option value="DSA">DSA</option>
            </select>

            <select
              value={filters.co}
              onChange={(e) => setFilters({ ...filters, co: e.target.value })}
              style={{ marginLeft: "10px" }}
            >
              <option value="">All CO</option>
              <option value="CO1">CO1</option>
              <option value="CO2">CO2</option>
              <option value="CO3">CO3</option>
            </select>

            <select
              value={filters.marks}
              onChange={(e) => setFilters({ ...filters, marks: e.target.value })}
              style={{ marginLeft: "10px" }}
            >
              <option value="">All Marks</option>
              <option value="2">2</option>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </div>

          {/* Filtered Questions */}
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))
          ) : (
            <p>No questions match the filter.</p>
          )}
        </div>

        {/* Generated Paper Section */}
        <div style={{ flex: 1 }}>
          <h2>Generated Paper</h2>
          <PaperBuilder 
            questions={selectedQuestions} 
            onDrop={handleDrop} 
            onRemove={handleRemoveFromPaper} 
          />

          {selectedQuestions.length > 0 && (
            <button
              onClick={handleGeneratePDF}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Generate Paper / Download
            </button>
          )}
        </div>
      </div>
    </DndProvider>
  );
};

export default GeneratePaper;
