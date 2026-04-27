import React, { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const validate = (form) => {
  const e = {};
  if (!form.currentPassword) e.currentPassword = 'Current password required';
  if (!form.newPassword) e.newPassword = 'New password required';
  else if (form.newPassword.length < 8 || form.newPassword.length > 16) e.newPassword = '8–16 characters';
  else if (!/[A-Z]/.test(form.newPassword)) e.newPassword = 'Must include uppercase letter';
  else if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.newPassword)) e.newPassword = 'Must include special character';
  return e;
};

export default function UserChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await api.put('/auth/password', form);
      toast.success('Password updated successfully!');
      setForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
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
        <h1 className="page-title">Change Password</h1>
        <p className="page-subtitle">Update your account password</p>
      </div>

      <div className="card" style={{ maxWidth: 480 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input type="password" className={`form-input ${errors.currentPassword ? 'error' : ''}`}
              placeholder="Your current password" value={form.currentPassword} onChange={set('currentPassword')} />
            {errors.currentPassword && <div className="form-error">{errors.currentPassword}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">New Password ({form.newPassword.length}/16)</label>
            <input type="password" className={`form-input ${errors.newPassword ? 'error' : ''}`}
              placeholder="8–16 chars, uppercase + special" value={form.newPassword} onChange={set('newPassword')} />
            {errors.newPassword && <div className="form-error">{errors.newPassword}</div>}
          </div>

          <div style={{ padding: 14, background: 'var(--bg)', borderRadius: 8, border: '1px solid var(--border)', marginBottom: 18, fontSize: 12, color: 'var(--text3)' }}>
            Password requirements: 8–16 characters, at least one uppercase letter, at least one special character (!@#$%^&amp;*...)
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <><span className="spinner" /> Updating…</> : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
