import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const StarRating = ({ value, onChange, interactive = false }) => (
  <span className="stars">
    {[1,2,3,4,5].map(i => (
      <span
        key={i}
        className={`star ${i <= value ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
        onClick={() => interactive && onChange && onChange(i)}
        style={{ fontSize: interactive ? 22 : 16 }}
      >★</span>
    ))}
  </span>
);

function RatingModal({ store, onClose, onSubmit }) {
  const [rating, setRating] = useState(store.userRating || 0);
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!rating) { toast.error('Please select a rating'); return; }
    setLoading(true);
    try {
      await api.post(`/stores/${store.id}/rating`, { rating });
      toast.success(store.userRating ? 'Rating updated!' : 'Rating submitted!');
      onSubmit();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{store.userRating ? 'Update Rating' : 'Rate Store'}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{store.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>{store.address}</div>
        </div>

        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 16, fontFamily: 'var(--mono)' }}>
            Select your rating
          </div>
          <span className="stars" onMouseLeave={() => setHovered(0)}>
            {[1,2,3,4,5].map(i => (
              <span
                key={i}
                className={`star interactive ${i <= (hovered || rating) ? 'filled' : ''}`}
                style={{ fontSize: 36, margin: '0 4px' }}
                onMouseEnter={() => setHovered(i)}
                onClick={() => setRating(i)}
              >★</span>
            ))}
          </span>
          {(hovered || rating) > 0 && (
            <div style={{ marginTop: 12, fontSize: 14, color: 'var(--text2)' }}>
              {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][hovered || rating]}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSubmit} disabled={loading || !rating}>
            {loading ? <><span className="spinner" /> Submitting…</> : 'Submit Rating'}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function UserStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [ratingModal, setRatingModal] = useState(null);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/stores', { params: { ...search, sortBy, sortOrder } });
      setStores(data.stores);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchStores(); }, [search, sortBy, sortOrder]);

  const toggleSort = (field) => {
    if (sortBy === field) setSortOrder(o => o === 'ASC' ? 'DESC' : 'ASC');
    else { setSortBy(field); setSortOrder('ASC'); }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Browse Stores</h1>
        <p className="page-subtitle">Find and rate stores in your area</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input className="filter-input" style={{ width: 220 }} placeholder="Search by name…"
          value={search.name} onChange={e => setSearch({ ...search, name: e.target.value })} />
        <input className="filter-input" style={{ width: 220 }} placeholder="Search by address…"
          value={search.address} onChange={e => setSearch({ ...search, address: e.target.value })} />
        <select className="filter-input" style={{ width: 180 }} value={`${sortBy}-${sortOrder}`}
          onChange={e => { const [f, o] = e.target.value.split('-'); setSortBy(f); setSortOrder(o); }}>
          <option value="name-ASC">Name A–Z</option>
          <option value="name-DESC">Name Z–A</option>
          <option value="address-ASC">Address A–Z</option>
          <option value="createdAt-DESC">Newest First</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-page"><div className="spinner" /></div>
      ) : stores.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">🏪</div><div className="empty-text">No stores found</div></div>
      ) : (
        <div className="stores-grid">
          {stores.map(store => (
            <div key={store.id} className="store-card">
              <div className="store-name">{store.name}</div>
              <div className="store-address">{store.address}</div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 6 }}>OVERALL RATING</div>
                {store.avgRating ? (
                  <div className="rating-display">
                    <StarRating value={Math.round(parseFloat(store.avgRating))} />
                    <span className="rating-num">{store.avgRating}</span>
                    <span className="rating-count">/ 5.0</span>
                  </div>
                ) : <span style={{ fontSize: 12, color: 'var(--text3)' }}>No ratings yet</span>}
              </div>

              {store.userRating && (
                <div style={{ marginBottom: 16, padding: '8px 12px', background: 'rgba(124,106,247,0.1)', borderRadius: 8, border: '1px solid rgba(124,106,247,0.2)' }}>
                  <div style={{ fontSize: 11, color: 'var(--accent2)', fontFamily: 'var(--mono)', marginBottom: 4 }}>YOUR RATING</div>
                  <StarRating value={store.userRating} />
                </div>
              )}

              <button
                className={`btn btn-sm ${store.userRating ? 'btn-secondary' : 'btn-primary'}`}
                style={{ width: '100%' }}
                onClick={() => setRatingModal(store)}
              >
                {store.userRating ? '✏ Update Rating' : '★ Rate This Store'}
              </button>
            </div>
          ))}
        </div>
      )}

      {ratingModal && (
        <RatingModal
          store={ratingModal}
          onClose={() => setRatingModal(null)}
          onSubmit={fetchStores}
        />
      )}
    </div>
  );
}
