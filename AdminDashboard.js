import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Platform overview and quick actions</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-label">Total Users</div>
          <div className="stat-value" style={{ color: 'var(--accent2)' }}>{stats?.totalUsers ?? 0}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏪</div>
          <div className="stat-label">Total Stores</div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{stats?.totalStores ?? 0}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-label">Total Ratings</div>
          <div className="stat-value" style={{ color: 'var(--gold2)' }}>{stats?.totalRatings ?? 0}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 8 }}>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Quick Actions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            <Link to="/admin/users/add" className="btn btn-primary">+ Add User</Link>
            <Link to="/admin/stores/add" className="btn btn-secondary">+ Add Store</Link>
            <Link to="/admin/users" className="btn btn-secondary">View All Users</Link>
            <Link to="/admin/stores" className="btn btn-secondary">View All Stores</Link>
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Platform Info</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Version', '1.0.0'],
              ['Stack', 'Express + PostgreSQL + React'],
              ['Auth', 'JWT Bearer Token'],
              ['Roles', 'Admin / User / Store Owner'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: 'var(--text3)', fontFamily: 'var(--mono)' }}>{k}</span>
                <span style={{ color: 'var(--text2)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
