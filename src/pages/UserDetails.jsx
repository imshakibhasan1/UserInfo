import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('User not found');
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span>Loading user...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
        <button className="btn-back btn" onClick={() => navigate('/showdata')}>
          Back to Users
        </button>
      </div>
    );
  }

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container py-5">
      <button className="btn-back btn mb-4" onClick={() => navigate('/showdata')}>
        Back to Users
      </button>

      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="detail-card">
            {/* Header */}
            

            {/* Info rows */}
            <div className="detail-body">
              <div className="info-item">
                <div className="info-label">Email</div>
                <div className="info-value">{user.email}</div>
              </div>

              <div className="info-item">
                <div className="info-label">Phone</div>
                <div className="info-value">{user.phone}</div>
              </div>

              <div className="info-item">
                <div className="info-label">Website</div>
                <div className="info-value">{user.website}</div>
              </div>

              <div className="info-item">
                <div className="info-label">Company</div>
                <div className="info-value">{user.company.name}</div>
                <div style={{ color: '#aaa', fontSize: '0.82rem', marginTop: '3px', fontStyle: 'italic' }}>
                  {user.company.catchPhrase}
                </div>
              </div>

              <div className="info-item">
                <div className="info-label">Address</div>
                <div className="info-value">
                  {user.address.street}, {user.address.suite}
                </div>
                <div style={{ color: '#888', fontSize: '0.875rem', marginTop: '2px' }}>
                  {user.address.city}, {user.address.zipcode}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
