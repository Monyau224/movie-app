import React from 'react';

function About() {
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
        padding: '50px 0',
        boxShadow: '0 8px 32px rgba(236, 72, 153, 0.3)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '80px',
            marginBottom: '20px',
            filter: 'drop-shadow(0 0 30px rgba(236, 72, 153, 0.8))',
            animation: 'float 3s ease-in-out infinite'
          }}>🎬</div>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
            marginBottom: '16px'
          }}>About MovieReview</h2>
          <p style={{
            color: '#fde047',
            fontSize: '20px',
            margin: 0,
            fontWeight: '500',
            textShadow: '0 2px 10px rgba(253, 224, 71, 0.3)'
          }}>✨ Your Ultimate Movie Review Platform ✨</p>
        </div>
      </div>

      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '60px 20px'
      }}>
        {/* Main Content Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(251, 191, 36, 0.4)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ fontSize: '40px' }}>🌟</div>
            <h3 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#fde047',
              margin: 0
            }}>What We Do</h3>
          </div>
          <p style={{
            color: '#e0f2fe',
            fontSize: '18px',
            lineHeight: '1.8',
            marginBottom: '0',
            fontWeight: '500'
          }}>
            MovieReview is your go-to platform for discovering, reviewing, and sharing your thoughts about movies. 
            We connect movie enthusiasts from around the world, making it easy to search for any film using the powerful 
            OMDb API, read authentic reviews from fellow movie lovers, and contribute your own ratings and insights.
          </p>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '30px'
        }}>
          {/* Feature 1 */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(245, 158, 11, 0.4)',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
            transition: 'all 0.3s',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 16px 48px rgba(245, 158, 11, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(245, 158, 11, 0.3)';
          }}
          >
            <div style={{ fontSize: '50px', marginBottom: '16px' }}>🔍</div>
            <h4 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#fbbf24',
              marginBottom: '12px'
            }}>Search Movies</h4>
            <p style={{
              color: '#e0f2fe',
              fontSize: '15px',
              lineHeight: '1.6',
              margin: 0
            }}>
              Access millions of movies instantly with our powerful search powered by OMDb API
            </p>
          </div>

          {/* Feature 2 */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(139, 92, 246, 0.4)',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)',
            transition: 'all 0.3s',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 16px 48px rgba(139, 92, 246, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.3)';
          }}
          >
            <div style={{ fontSize: '50px', marginBottom: '16px' }}>📝</div>
            <h4 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#c084fc',
              marginBottom: '12px'
            }}>Write Reviews</h4>
            <p style={{
              color: '#e0f2fe',
              fontSize: '15px',
              lineHeight: '1.6',
              margin: 0
            }}>
              Share your unique perspective and rate movies to help others discover great films
            </p>
          </div>

          {/* Feature 3 */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
            transition: 'all 0.3s',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 16px 48px rgba(16, 185, 129, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(16, 185, 129, 0.3)';
          }}
          >
            <div style={{ fontSize: '50px', marginBottom: '16px' }}>🔐</div>
            <h4 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#34d399',
              marginBottom: '12px'
            }}>Secure Storage</h4>
            <p style={{
              color: '#e0f2fe',
              fontSize: '15px',
              lineHeight: '1.6',
              margin: 0
            }}>
              All reviews are safely stored in Firebase Firestore with top-notch security
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(236, 72, 153, 0.4)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ fontSize: '40px' }}>⚡</div>
            <h3 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#fde047',
              margin: 0
            }}>Built With Modern Tech</h3>
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            {['React', 'Firebase', 'Firestore', 'OMDb API', 'Authentication'].map((tech, index) => (
              <div key={index} style={{
                background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.3) 0%, rgba(245, 158, 11, 0.3) 100%)',
                padding: '10px 20px',
                borderRadius: '20px',
                border: '2px solid rgba(251, 191, 36, 0.5)',
                color: '#fde047',
                fontWeight: '700',
                fontSize: '14px',
                boxShadow: '0 4px 12px rgba(251, 191, 36, 0.3)'
              }}>
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(245, 158, 11, 0.4)',
          borderRadius: '24px',
          padding: '50px 40px',
          boxShadow: '0 20px 60px rgba(245, 158, 11, 0.4)'
        }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎉</div>
          <h3 style={{
            fontSize: '32px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '16px'
          }}>Start Your Journey Today!</h3>
          <p style={{
            color: '#e0f2fe',
            fontSize: '18px',
            marginBottom: '28px',
            fontWeight: '500'
          }}>
            Join our community of movie lovers and share your passion for cinema
          </p>
          <a 
            href="/signup"
            style={{
              display: 'inline-block',
              padding: '16px 40px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #8b5cf6 100%)',
              color: 'white',
              fontWeight: '700',
              borderRadius: '12px',
              textDecoration: 'none',
              boxShadow: '0 8px 30px rgba(245, 158, 11, 0.5)',
              transition: 'all 0.3s',
              fontSize: '18px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.boxShadow = '0 12px 40px rgba(245, 158, 11, 0.7)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 30px rgba(245, 158, 11, 0.5)';
            }}
          >
            🚀 Get Started Now
          </a>
        </div>
      </div>

      <style>
        {`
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

export default About;