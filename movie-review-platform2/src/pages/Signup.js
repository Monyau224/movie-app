import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      setError('');
      await signup(email, password);
      navigate('/my-reviews');
    } catch (err) {
      setError('Sign up failed: ' + (err.message || 'Please try again'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 16px'
    }}>
      <div style={{ maxWidth: '480px', width: '100%' }}>
        {/* Logo/Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #8b5cf6 100%)',
              padding: '16px',
              borderRadius: '50%',
              fontSize: '48px',
              boxShadow: '0 10px 40px rgba(16, 185, 129, 0.6)',
              animation: 'float 3s ease-in-out infinite'
            }}>
              ✨
            </div>
          </div>
          <h2 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '8px'
          }}>Join MovieReview! 🎉</h2>
          <p style={{ 
            color: '#fde047',
            fontSize: '16px',
            fontWeight: '500',
            textShadow: '0 2px 10px rgba(253, 224, 71, 0.3)'
          }}>Create your account and start reviewing</p>
        </div>

        {/* Signup Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(16, 185, 129, 0.4)',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(16, 185, 129, 0.4)',
          padding: '40px'
        }}>
          {error && (
            <div style={{
              marginBottom: '24px',
              padding: '16px',
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(220, 38, 38, 0.3) 100%)',
              border: '2px solid rgba(239, 68, 68, 0.6)',
              borderRadius: '12px',
              color: '#fecaca',
              fontSize: '14px',
              fontWeight: '500',
              boxShadow: '0 8px 24px rgba(239, 68, 68, 0.3)'
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                color: '#a7f3d0',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '10px',
                textShadow: '0 2px 8px rgba(167, 243, 208, 0.3)'
              }}>
                📧 Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
                    border: '2px solid rgba(16, 185, 129, 0.4)',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    boxSizing: 'border-box',
                    boxShadow: '0 4px 16px rgba(16, 185, 129, 0.2)',
                    fontWeight: '500'
                  }}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={(e) => {
                    e.target.style.boxShadow = '0 0 0 4px rgba(16, 185, 129, 0.3), 0 4px 16px rgba(16, 185, 129, 0.4)';
                    e.target.style.borderColor = '#10b981';
                    e.target.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)';
                  }}
                  onBlur={(e) => {
                    e.target.style.boxShadow = '0 4px 16px rgba(16, 185, 129, 0.2)';
                    e.target.style.borderColor = 'rgba(16, 185, 129, 0.4)';
                    e.target.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)';
                  }}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                color: '#a7f3d0',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '10px',
                textShadow: '0 2px 8px rgba(167, 243, 208, 0.3)'
              }}>
                🔒 Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
                    border: '2px solid rgba(139, 92, 246, 0.4)',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s',
                    boxSizing: 'border-box',
                    boxShadow: '0 4px 16px rgba(139, 92, 246, 0.2)',
                    fontWeight: '500'
                  }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={(e) => {
                    e.target.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.3), 0 4px 16px rgba(139, 92, 246, 0.4)';
                    e.target.style.borderColor = '#8b5cf6';
                    e.target.style.background = 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)';
                  }}
                  onBlur={(e) => {
                    e.target.style.boxShadow = '0 4px 16px rgba(139, 92, 246, 0.2)';
                    e.target.style.borderColor = 'rgba(139, 92, 246, 0.4)';
                    e.target.style.background = 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)';
                  }}
                  required
                />
              </div>
              <p style={{
                fontSize: '12px',
                color: '#a7f3d0',
                marginTop: '8px',
                fontWeight: '500'
              }}>
                💡 Must be at least 6 characters
              </p>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: loading ? 'rgba(16, 185, 129, 0.5)' : 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #8b5cf6 100%)',
                color: 'white',
                fontWeight: '700',
                borderRadius: '12px',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 8px 30px rgba(16, 185, 129, 0.5)',
                fontSize: '17px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 12px 40px rgba(16, 185, 129, 0.7)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 30px rgba(16, 185, 129, 0.5)';
                }
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '3px solid rgba(255, 255, 255, 0.3)',
                    borderTop: '3px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Creating Account...
                </>
              ) : (
                <>
                  🚀 Create Account
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{
            position: 'relative',
            margin: '32px 0'
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center'
            }}>
              <div style={{
                width: '100%',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.5), transparent)'
              }}></div>
            </div>
            <div style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              fontSize: '14px'
            }}>
              <span style={{
                padding: '0 12px',
                background: 'rgba(15, 23, 42, 0.8)',
                color: '#fde047',
                fontWeight: '600'
              }}>OR</span>
            </div>
          </div>

          {/* Login Link */}
          <div style={{ 
            textAlign: 'center',
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
            borderRadius: '12px',
            border: '2px solid rgba(251, 191, 36, 0.3)'
          }}>
            <p style={{ color: '#a7f3d0', margin: 0, fontWeight: '500' }}>
              Already have an account? 🎬{' '}
              <Link 
                to="/login" 
                style={{
                  color: '#fbbf24',
                  fontWeight: '700',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  textShadow: '0 2px 8px rgba(251, 191, 36, 0.3)'
                }}
                onMouseEnter={(e) => e.target.style.color = '#fde047'}
                onMouseLeave={(e) => e.target.style.color = '#fbbf24'}
              >
                Log In Here! 👋
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p style={{
          textAlign: 'center',
          color: 'rgba(167, 243, 208, 0.7)',
          fontSize: '13px',
          marginTop: '32px',
          fontWeight: '500'
        }}>
          🌟 Join thousands of movie lovers sharing their reviews
        </p>
      </div>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          ::placeholder {
            color: rgba(167, 243, 208, 0.6);
            font-weight: 500;
          }
        `}
      </style>
    </div>
  );
}

export default Signup;