import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

function Header() {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.4) 0%, rgba(236, 72, 153, 0.4) 100%)',
      backdropFilter: 'blur(20px)',
      borderBottom: '2px solid rgba(236, 72, 153, 0.5)',
      boxShadow: '0 4px 24px rgba(236, 72, 153, 0.3)',
      padding: '16px 0',
      marginBottom: '0'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Logo */}
        <Link 
          to="/" 
          style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
         MovieReview
        </Link>

        {/* Navigation Links */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          flex: 1,
          justifyContent: 'center'
        }}>
          <Link 
            to="/" 
            style={{
              color: '#fde047',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '16px',
              transition: 'all 0.3s',
              textShadow: '0 2px 8px rgba(253, 224, 71, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#fbbf24';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#fde047';
              e.target.style.transform = 'translateY(0)';
            }}
          >
           Home
          </Link>
          
          {currentUser && (
            <Link 
              to="/my-reviews" 
              style={{
                color: '#a7f3d0',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '16px',
                transition: 'all 0.3s',
                textShadow: '0 2px 8px rgba(167, 243, 208, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#10b981';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#a7f3d0';
                e.target.style.transform = 'translateY(0)';
              }}
            >
             My Reviews
            </Link>
          )}
          
          <Link 
            to="/about" 
            style={{
              color: '#c084fc',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '16px',
              transition: 'all 0.3s',
              textShadow: '0 2px 8px rgba(192, 132, 252, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#8b5cf6';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#c084fc';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            About
          </Link>
        </div>

        {/* Auth Section */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          {currentUser ? (
            <>
              <span style={{
                color: '#fde047',
                fontWeight: '600',
                fontSize: '14px',
                textShadow: '0 2px 8px rgba(253, 224, 71, 0.3)'
              }}>
                Hi, {currentUser.email.split('@')[0]}
              </span>
              <button 
                onClick={handleLogout}
                style={{
                  padding: '8px 20px',
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.4)';
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login"
                style={{
                  padding: '8px 20px',
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
                  color: '#fde047',
                  border: '2px solid rgba(251, 191, 36, 0.5)',
                  borderRadius: '8px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all 0.3s',
                  display: 'inline-block'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.borderColor = '#fbbf24';
                  e.target.style.boxShadow = '0 4px 16px rgba(251, 191, 36, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.borderColor = 'rgba(251, 191, 36, 0.5)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Login
              </Link>
              <Link 
                to="/signup"
                style={{
                  padding: '8px 20px',
                  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;