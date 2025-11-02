import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

function MovieDetails() {
  const { imdbID } = useParams();
  const { currentUser } = useContext(AuthContext);
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loadingMovie, setLoadingMovie] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [error, setError] = useState('');

  // Fetch movie from OMDb
  useEffect(() => {
    const fetchMovie = async () => {
      if (!imdbID) return;
      setLoadingMovie(true);
      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;
        const res = await fetch(
          `https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`
        );
        const data = await res.json();
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found.');
        }
      } catch (err) {
        setError('Failed to load movie details.');
        console.error(err);
      } finally {
        setLoadingMovie(false);
      }
    };
    fetchMovie();
  }, [imdbID]);

  // Fetch reviews from Firestore
  useEffect(() => {
    const fetchReviews = async () => {
      if (!imdbID) return;
      setLoadingReviews(true);
      try {
        const q = query(collection(db, 'reviews'), where('imdbID', '==', imdbID));
        const querySnapshot = await getDocs(q);
        const reviewsList = [];
        querySnapshot.forEach((doc) => {
          reviewsList.push({ id: doc.id, ...doc.data() });
        });
        setReviews(reviewsList);
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setLoadingReviews(false);
      }
    };
    fetchReviews();
  }, [imdbID]);

  // Helper: Check if review belongs to current user
  const isMyReview = (reviewUserId) => {
    return currentUser && currentUser.uid === reviewUserId;
  };

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        padding: '60px 20px'
      }}>
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          padding: '32px',
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(220, 38, 38, 0.3) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(239, 68, 68, 0.6)',
          borderRadius: '16px',
          color: '#fecaca',
          textAlign: 'center',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          ⚠️ {error}
        </div>
      </div>
    );
  }

  if (loadingMovie) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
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
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        {/* Movie Info Section */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(251, 191, 36, 0.4)',
          borderRadius: '24px',
          padding: '40px',
          marginBottom: '40px',
          boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(250px, 350px) 1fr',
            gap: '40px',
            '@media (max-width: 768px)': {
              gridTemplateColumns: '1fr'
            }
          }}>
            {/* Poster */}
            <div style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
              border: '3px solid rgba(251, 191, 36, 0.5)'
            }}>
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.Title}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
                }}
              />
            </div>

            {/* Movie Details */}
            <div>
              <h2 style={{
                fontSize: '36px',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '12px'
              }}>
                {movie.Title} 🎬
              </h2>
              
              <div style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                padding: '6px 16px',
                borderRadius: '20px',
                color: 'white',
                fontWeight: '700',
                fontSize: '16px',
                marginBottom: '24px',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)'
              }}>
                📅 {movie.Year}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
                  borderRadius: '12px',
                  border: '2px solid rgba(251, 191, 36, 0.5)',
                  marginBottom: '12px'
                }}>
                  <strong style={{ color: '#fde047' }}>🎭 Genre:</strong>
                  <span style={{ color: '#e0f2fe', marginLeft: '8px' }}>{movie.Genre}</span>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)',
                  borderRadius: '12px',
                  border: '2px solid rgba(139, 92, 246, 0.4)',
                  marginBottom: '12px'
                }}>
                  <strong style={{ color: '#c084fc' }}>🎬 Director:</strong>
                  <span style={{ color: '#e0f2fe', marginLeft: '8px' }}>{movie.Director}</span>
                </div>
              </div>

              <div style={{
                padding: '16px',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px',
                border: '2px solid rgba(16, 185, 129, 0.3)',
                marginBottom: '20px'
              }}>
                <strong style={{ color: '#a7f3d0', display: 'block', marginBottom: '8px' }}>📖 Plot:</strong>
                <p style={{ color: '#e0f2fe', lineHeight: '1.6', margin: 0 }}>{movie.Plot}</p>
              </div>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                borderRadius: '12px',
                marginBottom: '24px',
                boxShadow: '0 4px 16px rgba(245, 158, 11, 0.5)'
              }}>
                <span style={{ fontSize: '24px' }}>⭐</span>
                <strong style={{ color: 'white', fontSize: '18px' }}>IMDb: {movie.imdbRating || 'N/A'}</strong>
              </div>

              <div>
                {currentUser ? (
                  <Link 
                    to={`/review/new/${imdbID}`}
                    style={{
                      display: 'inline-block',
                      padding: '14px 32px',
                      background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #8b5cf6 100%)',
                      color: 'white',
                      fontWeight: '700',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      boxShadow: '0 8px 24px rgba(16, 185, 129, 0.5)',
                      transition: 'all 0.3s',
                      fontSize: '16px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 12px 32px rgba(16, 185, 129, 0.7)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.5)';
                    }}
                  >
                    ✍️ Write a Review
                  </Link>
                ) : (
                  <Link 
                    to="/login"
                    style={{
                      display: 'inline-block',
                      padding: '14px 32px',
                      background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.3) 0%, rgba(245, 158, 11, 0.3) 100%)',
                      color: '#fde047',
                      fontWeight: '700',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      border: '2px solid rgba(251, 191, 36, 0.6)',
                      transition: 'all 0.3s',
                      fontSize: '16px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.borderColor = '#fbbf24';
                      e.target.style.boxShadow = '0 8px 24px rgba(251, 191, 36, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.borderColor = 'rgba(251, 191, 36, 0.6)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    🔓 Log in to write a review
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(236, 72, 153, 0.4)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)'
        }}>
          <h3 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: '#fde047',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            💬 Reviews ({reviews.length})
          </h3>

          {loadingReviews ? (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '40px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                border: '4px solid transparent',
                borderTop: '4px solid #f59e0b',
                borderRight: '4px solid #ec4899',
                borderBottom: '4px solid #8b5cf6',
                borderLeft: '4px solid #10b981',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
            </div>
          ) : reviews.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
              borderRadius: '16px',
              border: '2px dashed rgba(251, 191, 36, 0.4)'
            }}>
              <div style={{ fontSize: '60px', marginBottom: '16px' }}>📝</div>
              <p style={{
                color: '#fde047',
                fontSize: '18px',
                fontWeight: '500',
                margin: 0
              }}>
                No reviews yet. Be the first to review! ✨
              </p>
            </div>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {reviews.map((review) => (
                <div 
                  key={review.id}
                  style={{
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)',
                    backdropFilter: 'blur(16px)',
                    border: '2px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '16px',
                    padding: '24px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(8px)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(16, 185, 129, 0.4)';
                    e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '12px',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}>
                    <div>
                      <h5 style={{
                        color: '#fde047',
                        fontSize: '20px',
                        fontWeight: '700',
                        marginBottom: '6px'
                      }}>
                        {review.movieTitle}
                      </h5>
                      <small style={{
                        color: isMyReview(review.userId) ? '#10b981' : '#a7f3d0',
                        fontWeight: '600',
                        fontSize: '14px'
                      }}>
                        {isMyReview(review.userId) ? '👤 You' : `👤 User ID: ${review.userId.substring(0, 8)}...`}
                      </small>
                    </div>
                    <div style={{
                      fontSize: '24px',
                      color: '#fbbf24',
                      textShadow: '0 2px 8px rgba(251, 191, 36, 0.5)'
                    }}>
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>

                  <p style={{
                    color: '#e0f2fe',
                    fontSize: '16px',
                    lineHeight: '1.6',
                    marginBottom: '12px',
                    padding: '12px',
                    background: 'rgba(0, 0, 0, 0.2)',
                    borderRadius: '8px'
                  }}>
                    {review.text}
                  </p>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}>
                    <small style={{
                      color: '#a7f3d0',
                      fontSize: '13px'
                    }}>
                      📅 {review.createdAt?.toDate 
                        ? review.createdAt.toDate().toLocaleDateString()
                        : 'Unknown date'}
                    </small>

                    {isMyReview(review.userId) && (
                      <Link 
                        to={`/review/edit/${review.id}`}
                        style={{
                          padding: '8px 20px',
                          background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                          color: 'white',
                          fontWeight: '600',
                          borderRadius: '8px',
                          textDecoration: 'none',
                          fontSize: '14px',
                          transition: 'all 0.3s',
                          boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.4)';
                        }}
                      >
                        ✏️ Edit My Review
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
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

export default MovieDetails;