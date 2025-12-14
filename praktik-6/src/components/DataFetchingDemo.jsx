import React, { useState, useEffect } from 'react';

const DataFetchingDemo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);
  const [userDetail, setUserDetail] = useState(null);

  // Efek untuk fetch semua users saat mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 1000)); // simulasi API
        const dummyUsers = [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
          { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
          { id: 4, name: 'Alice Brown', email: 'alice@example.com' }
        ];
        setUsers(dummyUsers);
      } catch (err) {
        setError('Gagal memuat data users');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Efek fetch detail user berdasarkan userId
  useEffect(() => {
    const fetchUserDetail = async () => {
      if (!userId) return;
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        const dummyUserDetail = {
          id: userId,
          name: `User ${userId}`,
          email: `user${userId}@example.com`,
          phone: `+62 812-3456-78${userId}`,
          address: `Jl. Contoh No. ${userId}, Jakarta`
        };
        setUserDetail(dummyUserDetail);
      } catch (err) {
        setError(`Gagal memuat detail user ${userId}`);
        console.error('Error fetching user detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetail();
  }, [userId]);

  const handleUserChange = (event) => {
    setUserId(parseInt(event.target.value, 10));
  };

  return (
    <div className="data-fetching-demo">
      <h2>Demo Data Fetching dengan useEffect</h2>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Memuat data...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="users-section">
        <h3>Daftar Users</h3>
        <div className="users-grid">
          {users.map(user => (
            <div
              key={user.id}
              className={`user-card ${userId === user.id ? 'active' : ''}`}
              onClick={() => setUserId(user.id)}
            >
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="user-detail-section">
        <h3>Detail User</h3>
        <div className="user-selector">
          <label>Pilih User ID: </label>
          <select value={userId} onChange={handleUserChange}>
            {[1, 2, 3, 4].map(id => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>
        </div>

        {userDetail && (
          <div className="user-detail-card">
            <h4>{userDetail.name}</h4>
            <p><strong>Email:</strong> {userDetail.email}</p>
            <p><strong>Phone:</strong> {userDetail.phone}</p>
            <p><strong>Address:</strong> {userDetail.address}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataFetchingDemo;
