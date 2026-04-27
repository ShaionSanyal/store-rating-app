import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../services/api';

const validate = (form) => {
  const e = {};
  if (!form.name) e.name = 'Name is required';
  else if (form.name.length < 20) e.name = 'Min 20 characters';
  else if (form.name.length > 60) e.name = 'Max 60 characters';
  if (!form.email) e.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
  if (!form.address) e.address = 'Address is required';
  else if (form.address.length > 400) e.address = 'Max 400 characters';
  return e;
};

export default function AdminAddStore() {
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/admin/users', { params: { role: 'user' } }).then(({ data }) => setUsers(data.users));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await api.post('/admin/stores', form);
      toast.success('Store created successfully!');
      navigate('/admin/stores');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create store');
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: '' });
  };

  return (
    <div>
      <div className="page-header">
        <Link to="/admin/stores" style={{ fontSize: 13, color: 'var(--text3)' }}>← Back to Stores</Link>
        <h1 className="page-title" style={{ marginTop: 8 }}>Add New Store</h1>
      </div>

      <div className="card" style={{ maxWidth: 560 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Store Name ({form.name.length}/60)</label>
            <input type="text" className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Min 20 characters" value={form.name} onChange={set('name')} />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Store Email</label>
            <input type="email" className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="store@example.com" value={form.email} onChange={set('email')} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea className={`form-input ${errors.address ? 'error' : ''}`}
              rows={3} placeholder="Max 400 characters" value={form.address} onChange={set('address')}
              style={{ resize: 'vertical' }} />
            {errors.address && <div className="form-error">{errors.address}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Assign Owner (optional)</label>
            <select className="form-select" value={form.ownerId} onChange={set('ownerId')}>
              <option value="">— No owner —</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
              ))}
            </select>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
              Assigning an owner will change their role to Store Owner.
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating…</> : 'Create Store'}
            </button>
            <Link to="/admin/stores" className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
