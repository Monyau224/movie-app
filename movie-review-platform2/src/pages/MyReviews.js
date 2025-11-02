import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { Link } from 'react-router-dom';

function MyReviews() {
  const { currentUser } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }
      try {
        const q = query(collection(db, 'reviews'), where('userId', '==', currentUser.uid));
        const snapshot = await getDocs(q);
        const reviewsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setReviews(reviewsData);
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [currentUser]);

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteDoc(doc(db, 'reviews', reviewId));
        setReviews(reviews.filter(review => review.id !== reviewId));
      } catch (err) {
        alert('Failed to delete review');
        console.error(err);
      }
    }
  };

  if (!currentUser) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(251, 191, 36, 0.4)',
          borderRadius: '24px',
          padding: '60px 40px',
          boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🔒</div>
          <h2 style={{
            color: '#fde047',
            fontSize: '28px',
            fontWeight: 'bold',
            marginBottom: '16px'
          }}>Access Denied</h2>
          <p style={{ color: '#a7f3d0', fontSize: '16px', marginBottom: '24px' }}>
            Please log in to view your reviews
          </p>
          <Link 
            to="/login"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #8b5cf6 100%)',
              color: 'white',
              fontWeight: '700',
              borderRadius: '12px',
              textDecoration: 'none',
              boxShadow: '0 8px 30px rgba(245, 158, 11, 0.5)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 40px rgba(245, 158, 11, 0.7)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 30px rgba(245, 158, 11, 0.5)';
            }}
          >
            🚀 Log In Now
          </Link>
        </div>
        <style>
          {`
            @keyframes gradientShift {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}
        </style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      paddingBottom: '60px'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
        backdropFilter: 'blur(20px)',
        borderBottom: '2px solid rgba(236, 72, 153, 0.4)',
        padding: '40px 0',
        boxShadow: '0 8px 32px rgba(236, 72, 153, 0.3)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '12px'
          }}>
            <div style={{
              fontSize: '60px',
              filter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.8))',
              animation: 'float 3s ease-in-out infinite'
            }}>📝</div>
            <h2 style={{
              fontSize: '42px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0
            }}>My Reviews</h2>
          </div>
          <p style={{
            color: '#fde047',
            fontSize: '18px',
            margin: 0,
            fontWeight: '500'
          }}>✨ Your personal collection of movie reviews</p>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        {loading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '100px 0'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              border: '4px solid transparent',
              borderTop: '4px solid #f59e0b',
              borderRight: '4px solid #ec4899',
              borderBottom: '4px solid #8b5cf6',
              borderLeft: '4px solid #10b981',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              boxShadow: '0 0 40px rgba(236, 72, 153, 0.6)'
            }}></div>
          </div>
        ) : reviews.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.15) 100%)',
            borderRadius: '24px',
            border: '2px dashed rgba(251, 191, 36, 0.5)',
            backdropFilter: 'blur(20px)'
          }}>
            <div style={{
              fontSize: '100px',
              marginBottom: '24px',
              filter: 'drop-shadow(0 0 30px rgba(236, 72, 153, 0.6))'
            }}>🎬</div>
            <h3 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#fde047',
              marginBottom: '12px'
            }}>No Reviews Yet!</h3>
            <p style={{
              color: '#a7f3d0',
              fontSize: '16px',
              marginBottom: '28px',
              fontWeight: '500'
            }}>Start your journey by writing your first movie review</p>
            <Link
              to="/"
              style={{
                display: 'inline-block',
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #8b5cf6 100%)',
                color: 'white',
                fontWeight: '700',
                borderRadius: '12px',
                textDecoration: 'none',
                boxShadow: '0 8px 30px rgba(245, 158, 11, 0.5)',
                transition: 'all 0.3s',
                fontSize: '16px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 40px rgba(245, 158, 11, 0.7)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 30px rgba(245, 158, 11, 0.5)';
              }}
            >
              🔍 Search for Movies
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '24px'
          }}>
            {reviews.map(review => (
              <div 
                key={review.id}
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)',
                  backdropFilter: 'blur(20px)',
                  border: '2px solid rgba(236, 72, 153, 0.4)',
                  borderRadius: '20px',
                  padding: '28px',
                  boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 16px 48px rgba(236, 72, 153, 0.5)';
                  e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.3)';
                  e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.4)';
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ flex: 1 }}>
                    <h5 style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#fde047',
                      marginBottom: '8px',
                      textShadow: '0 2px 10px rgba(253, 224, 71, 0.3)'
                    }}>
                      🎬 {review.movieTitle}
                    </h5>
                    <div style={{
                      display: 'inline-block',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                      padding: '6px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: 'white',
                      boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
                    }}>
                      ⭐ Rating: {review.rating}/5
                    </div>
                  </div>
                </div>
                
                <p style={{
                  color: '#e0f2fe',
                  fontSize: '16px',
                  lineHeight: '1.6',
                  marginBottom: '20px',
                  padding: '16px',
                  background: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: '12px',
                  border: '1px solid rgba(16, 185, 129, 0.3)'
                }}>
                  {review.text}
                </p>
                
                <div style={{
                  display: 'flex',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}>
                  <Link 
                    to={`/review/edit/${review.id}`}
                    style={{
                      padding: '10px 24px',
                      background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                      color: 'white',
                      fontWeight: '600',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)',
                      transition: 'all 0.3s',
                      fontSize: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 16px rgba(16, 185, 129, 0.4)';
                    }}
                  >
                    ✏️ Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(review.id)}
                    style={{
                      padding: '10px 24px',
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: 'white',
                      fontWeight: '600',
                      borderRadius: '10px',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 16px rgba(239, 68, 68, 0.4)',
                      transition: 'all 0.3s',
                      fontSize: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 24px rgba(239, 68, 68, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 16px rgba(239, 68, 68, 0.4)';
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </div>
  );
}

export default MyReviews;