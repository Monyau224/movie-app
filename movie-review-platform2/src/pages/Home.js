import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setError('');
    setMovies([]);
    setLoading(true);

    try {
      const apiKey = process.env.REACT_APP_OMDB_API_KEY;
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${apiKey}`
      );
      const data = await res.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setError(data.Error || 'No movies found.');
      }
    } catch (err) {
      setError('Failed to fetch movies.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (imdbID) => {
    navigate(`/movie/${imdbID}`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      paddingBottom: '40px'
    }}>
      {/* Header Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
        backdropFilter: 'blur(20px)',
        borderBottom: '2px solid rgba(236, 72, 153, 0.4)',
        padding: '32px 0',
        boxShadow: '0 8px 32px rgba(236, 72, 153, 0.3)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 16px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '16px'
          }}>
            <div style={{
              fontSize: '50px',
              filter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.8))',
              animation: 'float 3s ease-in-out infinite'
            }}>🎬</div>
            <h1 style={{
              fontSize: '42px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0,
              textShadow: '0 0 30px rgba(236, 72, 153, 0.5)'
            }}>MovieReview</h1>
          </div>
          <p style={{
            color: '#fde047',
            fontSize: '20px',
            margin: 0,
            textShadow: '0 2px 10px rgba(253, 224, 71, 0.5)',
            fontWeight: '500'
          }}>🌟 Discover, search, and review your favorite films 🌟</p>
        </div>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '32px 16px'
      }}>
        {/* Search Section */}
        <div style={{ marginBottom: '48px' }}>
          <form onSubmit={handleSearch} style={{
            maxWidth: '672px',
            margin: '0 auto'
          }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                style={{
                  width: '100%',
                  padding: '18px 150px 18px 24px',
                  fontSize: '18px',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
                  backdropFilter: 'blur(16px)',
                  border: '2px solid rgba(251, 191, 36, 0.6)',
                  color: 'white',
                  outline: 'none',
                  transition: 'all 0.3s',
                  boxShadow: '0 8px 32px rgba(236, 72, 153, 0.3)'
                }}
                placeholder="Search for any movie..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={(e) => {
                  e.target.style.boxShadow = '0 0 0 4px rgba(251, 191, 36, 0.4), 0 8px 32px rgba(236, 72, 153, 0.5)';
                  e.target.style.borderColor = '#fbbf24';
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = '0 8px 32px rgba(236, 72, 153, 0.3)';
                  e.target.style.borderColor = 'rgba(251, 191, 36, 0.6)';
                }}
              />
              <button 
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '8px',
                  padding: '12px 28px',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #8b5cf6 100%)',
                  color: 'white',
                  borderRadius: '9999px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 20px rgba(245, 158, 11, 0.5)',
                  opacity: loading ? 0.7 : 1,
                  fontSize: '16px'
                }}
                type="submit"
                disabled={loading}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 8px 30px rgba(245, 158, 11, 0.8)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 4px 20px rgba(245, 158, 11, 0.5)';
                }}
              >
                {loading ? '⏳ Searching...' : '🔍 Search'}
              </button>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            maxWidth: '672px',
            margin: '0 auto 32px',
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(220, 38, 38, 0.3) 100%)',
            backdropFilter: 'blur(12px)',
            border: '2px solid rgba(239, 68, 68, 0.6)',
            borderRadius: '12px',
            color: '#fecaca',
            fontWeight: '500',
            boxShadow: '0 8px 32px rgba(239, 68, 68, 0.3)'
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '80px 0'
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
        )}

        {/* Movies Grid */}
        {!loading && movies.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '28px'
          }}>
            {movies.map((movie) => (
              <MovieCard 
                key={movie.imdbID}
                movie={movie}
                onClick={() => handleMovieClick(movie.imdbID)}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && movies.length === 0 && query === '' && (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
            borderRadius: '24px',
            border: '2px dashed rgba(251, 191, 36, 0.4)'
          }}>
            <div style={{
              fontSize: '120px',
              marginBottom: '24px',
              filter: 'drop-shadow(0 0 30px rgba(236, 72, 153, 0.6))',
              animation: 'float 3s ease-in-out infinite'
            }}>🎬</div>
            <h2 style={{
              fontSize: '32px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '12px'
            }}>Start Your Movie Journey 🚀</h2>
            <p style={{
              color: '#fde047',
              fontSize: '18px',
              fontWeight: '500',
              textShadow: '0 2px 10px rgba(253, 224, 71, 0.3)'
            }}>Search for any movie to begin exploring reviews and ratings ✨</p>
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
          ::placeholder {
            color: rgba(253, 224, 71, 0.7);
            font-weight: 500;
          }
        `}
      </style>
    </div>
  );
}

// Separate MovieCard component to avoid querySelector issues
function MovieCard({ movie, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        cursor: 'pointer',
        transition: 'all 0.3s',
        transform: isHovered ? 'translateY(-10px) scale(1.03)' : 'translateY(0) scale(1)'
      }}
    >
      <div 
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.15) 100%)',
          backdropFilter: 'blur(16px)',
          border: `2px solid ${isHovered ? '#fbbf24' : 'rgba(236, 72, 153, 0.4)'}`,
          transition: 'all 0.3s',
          boxShadow: isHovered ? '0 20px 60px rgba(251, 191, 36, 0.6)' : '0 8px 32px rgba(139, 92, 246, 0.4)'
        }}
      >
        <div style={{
          aspectRatio: '2/3',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            color: 'white',
            zIndex: 1,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}>
            🎬 FILM
          </div>
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
            alt={movie.Title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s',
              transform: isHovered ? 'scale(1.15)' : 'scale(1)'
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
            }}
          />
        </div>
        <div style={{ 
          padding: '16px',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)'
        }}>
          <h3 
            style={{
              color: isHovered ? '#fde047' : 'white',
              fontWeight: '700',
              fontSize: '18px',
              marginBottom: '10px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              transition: 'color 0.3s',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
            }}
          >
            {movie.Title}
          </h3>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '700',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)'
            }}>{movie.Year}</span>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.3) 0%, rgba(245, 158, 11, 0.3) 100%)',
              padding: '4px 10px',
              borderRadius: '12px',
              border: '1px solid rgba(251, 191, 36, 0.5)'
            }}>
              <span style={{ fontSize: '16px' }}>⭐</span>
              <span style={{
                fontSize: '12px',
                color: '#fde047',
                fontWeight: '600'
              }}>Review</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;