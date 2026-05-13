import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <div className="hero-section">
        <div className="container">
          <div className="hero-badge">LIVE API DATA</div>
          <h1>User<br />View App</h1>
          <p>
            A web application that fetche real user data from a public API
            and displays it in a card with responsive interface.
          </p>
          <button
            style={{
              background: '#fff',
              color: '#111',
              border: 'none',
              borderRadius: '6px',
              padding: '10px 24px',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
            }}
            onClick={() => navigate('/showdata')}
          >
            Browse Users
          </button>
        </div>
      </div>

      
      <div className="container py-5">
        <div className="mb-5">
          <p style={{ color: '#aaa', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
            What this app does
          </p>
          <h2 style={{ fontWeight: 600, fontSize: '1.4rem', letterSpacing: '-0.5px', color: '#111' }}>
            Built with React, React Router &amp; Bootstrap
          </h2>
        </div>

        <div className="row g-3">
          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-number">01</div>
              <h5>User Listing</h5>
              <p>
                Fetches 10 users from the JSONPlaceholder API and displays
                them in a responsive card grid.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-number">02</div>
              <h5>User Details</h5>
              <p>
                Click any user to view their full profile — contact info,
                company, and address on a dedicated page.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-number">03</div>
              <h5>Contact Form</h5>
              <p>
                A validated contact form with name, email, and message
                fields with proper error handling.
              </p>
            </div>
          </div>
        </div>

        {/* Tech stack */}
        <div className="mt-5 pt-2">
          <p style={{ color: '#bbb', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
            Stack
          </p>
          <div className="d-flex gap-2 flex-wrap">
            {['React 18', 'React Router v6', 'Bootstrap 5', 'JSONPlaceholder API'].map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
