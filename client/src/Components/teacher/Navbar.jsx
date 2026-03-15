import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { assets } from '../../assets/assets';
import {useClerk, UserButton, useUser} from '@clerk/clerk-react'

const TeacherNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isMyQuestionListPage = location.pathname.includes('/my-questions');

  const handleLogoClick = () => {
    navigate('/');
  };

  const {openSignIn} = useClerk()
  const {user} = useUser()

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: isMyQuestionListPage ? '#E5F0FF' : '#FFFFFF',
        color: '#1F2937',
        padding: '12px 20px',
        fontFamily: 'sans-serif',
        borderBottom: '1px solid #E5E7EB',
        width: '100%',
        maxWidth: '100vw',
        overflowX: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
          src={assets.logo1}
          alt="logo"
          onClick={handleLogoClick}
          style={{
            height: '40px',
            maxWidth: '160px',
            width: '100%',
            objectFit: 'contain',
            cursor: 'pointer',
          }}
        />
      </div>

      {/* Desktop Links */}
      <div className="hide-on-mobile" style={{ gap: '20px', fontSize: '14px', display: 'flex' }}>
        <a href="/add-question" style={{ color: '#3B82F6', textDecoration: 'none' }}>Add Question</a>
        <a href="/my-questions" style={{ color: '#3B82F6', textDecoration: 'none' }}>My Questions</a>
        <a href="/dashboard" style={{ color: '#3B82F6', textDecoration: 'none' }}>Dashboard</a>
      </div>

      {/* Desktop Buttons */}
      <div className="hide-on-mobile" style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={() => navigate('/register?as=moderator')}
          style={{
            backgroundColor: '#3B82F6',
            color: '#FFFFFF',
            padding: '6px 12px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Become Admin
        </button>

      { user ? <UserButton/> :
        <button
        onClick={() => openSignIn()}
        style={{
          backgroundColor: '#10B981',
          color: '#FFFFFF',
          padding: '6px 12px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Create Account
      </button>}
      </div>

      {/* Mobile View: User Icon + Links */}
      <div
        className="show-on-mobile"
        style={{
          display: 'none',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '12px',
          fontSize: '14px',
        }}
      >
        {/* Mobile Links as Text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <a href="/register?as=moderator" style={{ color: '#3B82F6', textDecoration: 'none' }}>Become Admin</a>
          <a href="/my-questions" style={{ color: '#3B82F6', textDecoration: 'none' }}>My Questions</a>
        </div>

        {/* User Icon */}
        <button
          onClick={() => navigate('/profile')}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
          }}
        >
          <img
            src={assets.user}
            alt="User Icon"
            style={{
              height: '30px',
              width: '30px',
              objectFit: 'contain',
            }}
          />
        </button>
      </div>
    </div>
  );
};

export default TeacherNavbar;
