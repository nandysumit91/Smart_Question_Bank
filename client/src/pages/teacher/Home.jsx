import React from "react";

const Home = () => {
  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(to right, #e3f2fd, #f3e5f5)", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center",
      padding: "40px"
    }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <img 
          src="https://images.openai.com/thumbnails/url/PcRvVnicu1mUUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw428XbMTTXxd9Wt0PXOMq90tiz3CM70LQ4oSTEwNzP1rQgMNPEP8PYzyKg0iQjONcwLc8nyNtE1qvBUKwYAlPonlg" 
          alt="JU Logo" 
          style={{ width: "120px", marginBottom: "20px" }}
        />
        <h1 style={{ fontSize: "2.5rem", color: "#4a148c", marginBottom: "10px" }}>
          JADAVPUR UNIVERSITY
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#555", maxWidth: "700px", margin: "0 auto" }}>
        Welcome! Manage your question bank and generate papers with ease.
        </p>
      </div>

      {/* Feature Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
        gap: "20px", 
        width: "100%", 
        maxWidth: "1000px" 
      }}>
        
        <div style={cardStyle}>
          <h2 style={cardTitle}>➕ Add Questions</h2>
          <p style={cardText}>Easily add new questions with subject, CO, marks, and year tags.</p>
          <button style={buttonStyle} onClick={() => window.location.href="/add-question"}>
            Go to Add Question
          </button>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>📋 My Questions</h2>
          <p style={cardText}>View and manage all the questions you’ve added in one place.</p>
          <button style={buttonStyle} onClick={() => window.location.href="/my-questions"}>
            View My Questions
          </button>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>📑 Dashboard</h2>
          <p style={cardText}>Generate structured question papers using filters and drag-and-drop.</p>
          <button style={buttonStyle} onClick={() => window.location.href="/dashboard"}>
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

// Reusable styles
const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const cardTitle = {
  fontSize: "1.5rem",
  color: "#2e7d32",
  marginBottom: "10px",
};

const cardText = {
  fontSize: "1rem",
  color: "#555",
  marginBottom: "15px",
};

const buttonStyle = {
  padding: "10px 15px",
  background: "#4a148c",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Home;
