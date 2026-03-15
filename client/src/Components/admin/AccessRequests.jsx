// src/components/moderator/AccessRequests.jsx
import React, { useEffect, useState } from 'react';

const AccessRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const storedRequests = JSON.parse(localStorage.getItem('accessRequests')) || [];
    setRequests(storedRequests);
  }, []);

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>📥 Access Requests</h2>

      {requests.length === 0 ? (
        <p>No access requests yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {requests.map((req, index) => (
            <li key={index} style={requestCardStyle}>
              <p><strong>Name:</strong> {req.name}</p>
              <p><strong>Email:</strong> {req.email}</p>
              <p><strong>Reason:</strong> {req.reason}</p>
              <p><strong>Submitted on:</strong> {new Date(req.timestamp).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const requestCardStyle = {
  backgroundColor: '#F9FAFB',
  padding: '15px',
  border: '1px solid #D1D5DB',
  borderRadius: '6px',
  marginBottom: '12px',
};

export default AccessRequests;
