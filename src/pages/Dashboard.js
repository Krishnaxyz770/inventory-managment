import React, { useState, useEffect } from 'react';
import { itemsAPI, categoriesAPI } from '../services/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalItems: 0,
    totalCategories: 0,
    lowStockItems: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const itemRes = await itemsAPI.getAll(1, 1000);
      const catRes = await categoriesAPI.getAll();

      const lowStock = itemRes.data.items.filter(item => item.quantity < 10).length;

      setStats({
        totalItems: itemRes.data.total,
        totalCategories: catRes.data.length,
        lowStockItems: lowStock,
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h3>Total Items</h3>
            <p style={{ fontSize: '2rem', color: '#3498db', fontWeight: 'bold' }}>{stats.totalItems}</p>
          </div>
          <div className="container" style={{ textAlign: 'center' }}>
            <h3>Total Categories</h3>
            <p style={{ fontSize: '2rem', color: '#3498db', fontWeight: 'bold' }}>{stats.totalCategories}</p>
          </div>
          <div className="container" style={{ textAlign: 'center' }}>
            <h3>Low Stock Items</h3>
            <p style={{ fontSize: '2rem', color: '#e74c3c', fontWeight: 'bold' }}>{stats.lowStockItems}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
