import React from 'react';
import { useNavigate } from 'react-router-dom';

function UserCard({ user }) {
  const navigate = useNavigate();
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="user-card card">
      <div className="card-body">
        <div className="d-flex align-items-center gap-3 mb-3">
          
          <div>
            <div className="card-title">{user.name}</div>
            <div style={{ color: '#aaa', fontSize: '0.78rem', fontFamily: "'DM Mono', monospace" }}>
              @{user.username}
            </div>
          </div>
        </div>

        <div className="card-text">{user.email}</div>
        <div className="card-text">{user.phone}</div>

        <button
          className="btn-view"
          onClick={() => navigate(`/users/${user.id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default UserCard;
