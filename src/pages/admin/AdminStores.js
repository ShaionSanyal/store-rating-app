import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Stars = ({ value }) => (
  <span className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} className={`star ${i <= Math.round(value) ? 'filled' : ''}`}>★</span>
    ))}
  </span>
);

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  const fetchStores = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/stores', { params: { ...filters, sortBy, sortOrder } });
      setStores(data.stores);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchStores(); }, [filters, sortBy, sortOrder]);

  const toggleSort = (field) => {
    if (sortBy === field) setSortOrder(o => o === 'ASC' ? 'DESC' : 'ASC');
    else { setSortBy(field); setSortOrder('ASC'); }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Stores</h1>
          <p className="page-subtitle">{stores.length} store(s) found</p>
        </div>
        <Link to="/admin/stores/add" className="btn btn-primary">+ Add Store</Link>
      </div>

      <div className="table-container">
        <div className="table-header">
          <div className="table-title">Store List</div>
          <div className="table-filters">
            {['name', 'email', 'address'].map(f => (
              <input key={f} className="filter-input" placeholder={`Filter ${f}`}
                value={filters[f]} onChange={e => setFilters({ ...filters, [f]: e.target.value })} />
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-page"><div className="spinner" /></div>
        ) : stores.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">🏪</div><div className="empty-text">No stores found</div></div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {[['name','Name'],['email','Email'],['address','Address']].map(([f,l]) => (
                  <th key={f} className={sortBy===f?'sorted':''} onClick={() => toggleSort(f)}>
                    {l}{sortBy===f?(sortOrder==='ASC'?' ↑':' ↓'):' ↕'}
                  </th>
                ))}
                <th>Rating</th>
                <th>Owner</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(s => (
                <tr key={s.id}>
                  <td style={{ color: 'var(--text)', fontWeight: 500 }}>{s.name}</td>
                  <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{s.email}</td>
                  <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.address}</td>
                  <td>
                    {s.avgRating ? (
                      <div className="rating-display">
                        <Stars value={parseFloat(s.avgRating)} />
                        <span className="rating-num">{s.avgRating}</span>
                      </div>
                    ) : <span style={{ color: 'var(--text3)', fontSize: 12 }}>No ratings</span>}
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>{s.owner?.name || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
