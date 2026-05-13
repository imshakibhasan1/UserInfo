import React, { useEffect, useState } from 'react';
import UserCard from '../components/UserCard';

function ShowData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch users');
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>User Directory</h1>
          <p>Data fetched from JSONPlaceholder API</p>
        </div>
      </div>

      <div className="container pb-5">
        {loading && (
          <div className="loading-wrapper">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span>Fetching users...</span>
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            Error: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <p style={{ color: '#aaa', fontSize: '0.82rem', marginBottom: '1.5rem' }}>
              {users.length} users found
            </p>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
              {users.map((user) => (
                <div className="col" key={user.id}>
                  <UserCard user={user} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ShowData;
