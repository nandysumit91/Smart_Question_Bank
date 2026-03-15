import React, { useState, useContext } from 'react';
import { AppContext } from '../../Context/AppContext';
import { useUser } from '@clerk/clerk-react';

const RequestAccess = () => {
  const { user } = useUser();
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can store this in a DB or send via email in future
    console.log("Access Request:", {
      name: user.fullName,
      email: user.primaryEmailAddress.emailAddress,
      reason,
    });

    setSubmitted(true);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: 'auto' }}>
      <h2 style={{ marginBottom: '20px' }}>Request Teacher Access</h2>

      {submitted ? (
        <p>✅ Your request has been submitted. The admin will review it shortly.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <label>
            Full Name:
            <input
  type="text"
  value={user.fullName}
  onChange={(e) => setUserName(e.target.value)} // <- this is required to allow editing
  style={inputStyle}
/>

          </label>
          <label>
            Email:
            <input type="email" value={user.primaryEmailAddress.emailAddress} readOnly style={inputStyle} />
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
