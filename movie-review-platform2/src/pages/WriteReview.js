// src/pages/WriteReviewPage.js  (170 lines, movies, no CSS file)
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { db, auth } from '../firebase';
import { collection, addDoc, doc, updateDoc, getDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';

const WriteReviewPage = () => {
  const { imdbID: placeId, reviewId } = useParams();   // ✅ read imdbID
  const location = useLocation();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [movieName, setMovieName] = useState('this movie');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ softened guard – allows edit route to load placeId from doc
  useEffect(() => {
    if (!reviewId && (!placeId || placeId === 'undefined' || placeId.trim() === '')) {
      console.warn('Missing placeId – redirecting to search');
      navigate('/search', { replace: true });
    }
  }, [placeId, reviewId, navigate]);

  // movie name (new review)
  useEffect(() => {
    if (location.state?.movie) setMovieName(location.state.movie.Title || location.state.movie.name);
  }, [location.state]);

  // load review if editing
  useEffect(() => {
    if (!reviewId) return;
    setIsEditing(true);
    getDoc(doc(db, 'reviews', reviewId)).then(snap => {
      if (snap.exists()) {
        const d = snap.data();
        setTitle(d.title || '');
        setComment(d.comment || '');
        setRating(d.rating || 5);
        setMovieName(d.movieName || 'this movie');
      }
    }).catch(console.error);
  }, [reviewId]);

  // auto sign-in
  useEffect(() => {
    if (!auth.currentUser) signInAnonymously(auth).catch(console.error);
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert('Signing in... Please try again in a moment.');
      return;
    }
    setLoading(true);

    const baseData = {
      title: title.trim(),
      comment: comment.trim(),
      rating: parseInt(rating, 10),
      updatedAt: new Date()
    };

    try {
      if (isEditing && reviewId) {
        // 1️⃣ fetch current doc to keep required fields intact
        const snap = await getDoc(doc(db, 'reviews', reviewId));
        if (!snap.exists()) throw new Error('Review not found');
        const old = snap.data();

        // 2️⃣ merge – only overwrite what we’re editing
        await updateDoc(doc(db, 'reviews', reviewId), {
          ...baseData,
          placeId: old.placeId,                 // keep original
          userId: old.userId,
          userName: old.userName,
          userEmail: old.userEmail,
          movieName: old.movieName || movieName
        });
        alert('Review updated!');
      } else {
        // new review – send full object
        await addDoc(collection(db, 'reviews'), {
          ...baseData,
          placeId: placeId,
          userId: auth.currentUser.uid,
          userName: auth.currentUser.displayName || auth.currentUser.email || 'Anonymous',
          userEmail: auth.currentUser.email,
          movieName,
          createdAt: new Date()
        });
        alert('Review submitted!');
      }
      navigate(`/movie/${placeId}`);
    } catch (err) {
      console.error(err);
      alert('Failed to save review.');
    } finally {
      setLoading(false);
    }
  };

  // same glass look you already use – no external CSS
  const glass = {
    paddingTop: '70px',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
  const card = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    border: '2px solid rgba(251, 191, 36, 0.4)',
    borderRadius: '24px',
    padding: '40px',
    maxWidth: '700px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4)',
    color: '#fde047'
  };

  if (!auth.currentUser)
    return (
      <div style={glass}>
        <div style={{ width: '48px', height: '48px', border: '4px solid transparent', borderTop: '4px solid #f59e0b', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );

  return (
    <div style={glass}>
      <div style={card}>
        <h2 className="mb-2" style={{ color: '#fde047' }}>{isEditing ? 'Edit Review' : 'Write a Review'}</h2>
        <p className="text-muted mb-1">For: <strong>{movieName}</strong></p>
        <p className="text-muted small mb-4">Posting as: <strong>{auth.currentUser?.displayName || auth.currentUser?.email || 'User'}</strong></p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Review Title</label>
            <input type="text" className="form-control" placeholder="e.g., Amazing cinematography!" value={title} onChange={e => setTitle(e.target.value)} required maxLength={100} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Rating</label>
            <select className="form-select" value={rating} onChange={e => setRating(e.target.value)}>
              {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {'⭐'.repeat(n)}</option>)}
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Your Review</label>
            <textarea className="form-control" rows="6" placeholder="Share your thoughts..." value={comment} onChange={e => setComment(e.target.value)} required minLength={10} />
            <small className="text-muted">Minimum 10 characters</small>
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success" disabled={loading}>{loading ? 'Saving...' : isEditing ? 'Update Review' : 'Submit Review'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)} disabled={loading}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WriteReviewPage;