import React, { useState } from 'react';
import { useUser } from '@clerk/clerk-react';

const RequestAccess = () => {
  const { user } = useUser();

  const [userName, setUserName] = useState(user?.fullName || '');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: userName || user?.fullName || '',
      email: user?.primaryEmailAddress?.emailAddress || '',
      reason,
      timestamp: new Date().toISOString()
    };

    try {
      // Store request in localStorage for Moderator Dashboard
      const existingRequests = JSON.parse(localStorage.getItem('accessRequests')) || [];
      existingRequests.push(data);
      localStorage.setItem('accessRequests', JSON.stringify(existingRequests));

      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error submitting request:', error);
      alert('Something went wrong. Try again later.');
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: 'auto' }}>
      <h2 style={{ marginBottom: '20px' }}>Request Teacher Access</h2>

      {submitted ? (
        <p>✅ Your request has been submitted. The moderator will review it shortly.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <label>
            Full Name:
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              style={inputStyle}
              required
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              value={user?.primaryEmailAddress?.emailAddress || ''}
              readOnly
              style={inputStyle}
            />
          </label>

          <label>
            Why do you want teacher access?
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              rows={3}
              style={inputStyle}
            />
          </label>

          <button type="submit" style={buttonStyle}>Submit Request</button>
        </form>
      )}
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '8px',
  marginTop: '5px',
  fontSize: '14px',
};

const buttonStyle = {
  backgroundColor: '#3B82F6',
  color: '#fff',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default RequestAccess;
