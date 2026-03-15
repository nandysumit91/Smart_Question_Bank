import React from 'react';
import { Link } from 'react-router-dom';
import { useClerk } from '@clerk/clerk-react';

const Navbar = () => {
  const { signOut } = useClerk();

  const handleLogout = () => {
    signOut();
  };

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: '15px 30px',
    color: '#fff',
  };

  const linksContainer = {
    display: 'flex',
    gap: '20px',
  };

  const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  const logoutButtonStyle = {
    backgroundColor: '#EF4444',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    cursor: 'pointer',
    borderRadius: '4px',
  };

  return (
    <nav style={navStyle}>
      <div style={linksContainer}>
        <Link to="/admin/generate-paper" style={linkStyle}>Generate Paper</Link>
        <Link to="/admin/questions" style={linkStyle}>View All Questions</Link>
        <Link to="/admin/preview-paper" style={linkStyle}>Preview</Link>
      </div>
      <button onClick={handleLogout} style={logoutButtonStyle}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
