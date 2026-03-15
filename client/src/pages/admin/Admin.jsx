import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../components/admin/Navbar'; // 🧭 Admin navbar

const Admin = () => {
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#F9FAFC',
    padding: '20px',
  };

  return (
    <div>
      <Navbar />

      <div style={containerStyle}>
        {/* Renders nested routes like /admin/generate-paper */}
        <Outlet />
      </div>
    </div>
  );
};

export default Admin;
