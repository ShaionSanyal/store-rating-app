import React, { useState } from 'react';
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
  if (!form.password) e.password = 'Password required';
  else if (form.password.length < 8 || form.password.length > 16) e.password = '8–16 characters';
  else if (!/[A-Z]/.test(form.password)) e.password = 'Must include uppercase';
  else if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.password)) e.password = 'Must include special char';
  if (form.address && form.address.length > 400) e.address = 'Max 400 characters';
  return e;
};

export default function AdminAddUser() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await api.post('/admin/users', form);
      toast.success('User created successfully!');
      navigate('/admin/users');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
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
        <Link to="/admin/users" style={{ fontSize: 13, color: 'var(--text3)' }}>← Back to Users</Link>
        <h1 className="page-title" style={{ marginTop: 8 }}>Add New User</h1>
      </div>

      <div className="card" style={{ maxWidth: 560 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name ({form.name.length}/60)</label>
            <input type="text" className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Min 20 characters" value={form.name} onChange={set('name')} />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="user@example.com" value={form.email} onChange={set('email')} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password ({form.password.length}/16)</label>
            <input type="password" className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="8–16 chars, uppercase + special" value={form.password} onChange={set('password')} />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address (optional)</label>
            <textarea className={`form-input ${errors.address ? 'error' : ''}`}
              rows={3} placeholder="Max 400 characters" value={form.address} onChange={set('address')}
              style={{ resize: 'vertical' }} />
            {errors.address && <div className="form-error">{errors.address}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-select" value={form.role} onChange={set('role')}>
              <option value="user">Normal User</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating…</> : 'Create User'}
            </button>
            <Link to="/admin/users" className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
