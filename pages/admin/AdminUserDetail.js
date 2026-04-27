import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';

const ROLE_LABELS = { admin: 'Admin', user: 'User', store_owner: 'Store Owner' };

export default function AdminUserDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/admin/users/${id}`).then(({ data }) => { setData(data); setLoading(false); });
  }, [id]);

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!data) return <div>User not found</div>;

  const { user, avgRating } = data;

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Link to="/admin/users" style={{ fontSize: 13, color: 'var(--text3)' }}>← Back to Users</Link>
          <h1 className="page-title" style={{ marginTop: 8 }}>User Details</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Profile Information</div>
          {[
            ['Name', user.name],
            ['Email', user.email],
            ['Address', user.address || '—'],
            ['Role', ROLE_LABELS[user.role]],
            ['Joined', new Date(user.createdAt).toLocaleDateString()],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
              <span style={{ color: 'var(--text3)', fontFamily: 'var(--mono)', fontSize: 12 }}>{k}</span>
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 10 }}>
            <span className={`badge badge-${user.role}`}>{ROLE_LABELS[user.role]}</span>
          </div>
        </div>

        {user.role === 'store_owner' && (
          <div className="card">
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Store Information</div>
            {user.store ? (
              <>
                {[
                  ['Store Name', user.store.name],
                  ['Store Email', user.store.email],
                  ['Address', user.store.address],
                  ['Average Rating', avgRating ? `${avgRating} / 5.0` : 'No ratings yet'],
                  ['Total Ratings', user.store.ratings?.length || 0],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                    <span style={{ color: 'var(--text3)', fontFamily: 'var(--mono)', fontSize: 12 }}>{k}</span>
                    <span style={{ color: 'var(--text)', fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
                {avgRating && (
                  <div style={{ marginTop: 16, padding: 16, background: 'var(--bg)', borderRadius: 8, textAlign: 'center' }}>
                    <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--gold2)' }}>{avgRating}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)' }}>Average Rating</div>
                  </div>
                )}
              </>
            ) : (
              <div style={{ color: 'var(--text3)', fontSize: 14 }}>No store assigned yet</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
