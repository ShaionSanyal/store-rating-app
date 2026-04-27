import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const Stars = ({ value }) => (
  <span className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} className={`star ${i <= Math.round(value || 0) ? 'filled' : ''}`}>★</span>
    ))}
  </span>
);

export default function StoreOwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('rating');
  const [sortOrder, setSortOrder] = useState('DESC');

  useEffect(() => {
    api.get('/store-owner/dashboard').then(({ data }) => { setData(data); setLoading(false); });
  }, []);

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!data) return <div className="empty-state"><div className="empty-icon">🏪</div><div className="empty-text">No store found</div></div>;

  const { store, avgRating, totalRatings } = data;

  const sortedRatings = [...(store.ratings || [])].sort((a, b) => {
    if (sortBy === 'rating') return sortOrder === 'ASC' ? a.rating - b.rating : b.rating - a.rating;
    const av = a.user?.[sortBy] || '';
    const bv = b.user?.[sortBy] || '';
    return sortOrder === 'ASC' ? av.localeCompare(bv) : bv.localeCompare(av);
  });

  const toggleSort = (field) => {
    if (sortBy === field) setSortOrder(o => o === 'ASC' ? 'DESC' : 'ASC');
    else { setSortBy(field); setSortOrder('ASC'); }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Store</h1>
        <p className="page-subtitle">{store.name}</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 28 }}>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-label">Average Rating</div>
          <div className="stat-value" style={{ color: 'var(--gold2)' }}>{avgRating || '—'}</div>
          {avgRating && <Stars value={parseFloat(avgRating)} />}
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-label">Total Ratings</div>
          <div className="stat-value" style={{ color: 'var(--accent2)' }}>{totalRatings}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Store Info</div>
          {[
            ['Name', store.name],
            ['Email', store.email],
            ['Address', store.address],
          ].map(([k, v]) => (
            <div key={k} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <div style={{ color: 'var(--text3)', fontFamily: 'var(--mono)', fontSize: 11, marginBottom: 3 }}>{k}</div>
              <div style={{ color: 'var(--text)', wordBreak: 'break-word' }}>{v}</div>
            </div>
          ))}
        </div>

        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Customer Ratings</div>
          </div>
          {sortedRatings.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">⭐</div><div className="empty-text">No ratings yet</div></div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th className={sortBy==='name'?'sorted':''} onClick={() => toggleSort('name')}>
                    Name{sortBy==='name'?(sortOrder==='ASC'?' ↑':' ↓'):' ↕'}
                  </th>
                  <th className={sortBy==='email'?'sorted':''} onClick={() => toggleSort('email')}>
                    Email{sortBy==='email'?(sortOrder==='ASC'?' ↑':' ↓'):' ↕'}
                  </th>
                  <th className={sortBy==='rating'?'sorted':''} onClick={() => toggleSort('rating')}>
                    Rating{sortBy==='rating'?(sortOrder==='ASC'?' ↑':' ↓'):' ↕'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedRatings.map(r => (
                  <tr key={r.id}>
                    <td style={{ color: 'var(--text)', fontWeight: 500 }}>{r.user?.name}</td>
                    <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{r.user?.email}</td>
                    <td>
                      <div className="rating-display">
                        <Stars value={r.rating} />
                        <span className="rating-num">{r.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
