import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [protectedData, setProtectedData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        const response = await api.get('/protected');
        setProtectedData(response.data);
      } catch (err) {
        setError('Failed to fetch protected data');
      }
    };

    fetchProtectedData();
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', marginLeft: '30px' }}>
        <h1>Dashboard</h1>
      </div>
      
      <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px', marginBottom: '20px' }}>
        <h3>Welcome, {user?.email}!</h3>
        <p>User ID: {user?.id}</p>
      </div>

       <button 
          onClick={logout}
          style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
    </div>
  );
};

export default Dashboard;
