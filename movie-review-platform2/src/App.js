// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';

// Pages
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import WriteReview from './pages/WriteReview';
import MyReviews from './pages/MyReviews';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="container mt-4">
          <Routes>
            {/* Required Pages (5) */}
            <Route path="/" element={<Home />} />
            <Route path="/movie/:imdbID" element={<MovieDetails />} />
            <Route path="/review/new/:imdbID" element={<WriteReview />} />
            <Route path="/review/edit/:reviewId" element={<WriteReview />} />
            <Route path="/my-reviews" element={<MyReviews />} />
            <Route path="/about" element={<About />} />

            {/* Auth Pages (not counted in 5, but needed) */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Optional: Redirect unknown routes */}
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;