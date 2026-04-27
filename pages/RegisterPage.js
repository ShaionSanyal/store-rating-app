import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const validate = (form) => {
  const e = {};
  if (!form.name) e.name = 'Name is required';
  else if (form.name.length < 20) e.name = 'Name must be at least 20 characters';
  else if (form.name.length > 60) e.name = 'Name must not exceed 60 characters';
  if (!form.email) e.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
  if (!form.password) e.password = 'Password is required';
  else if (form.password.length < 8 || form.password.length > 16) e.password = 'Password must be 8–16 characters';
  else if (!/[A-Z]/.test(form.password)) e.password = 'Must include an uppercase letter';
  else if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.password)) e.password = 'Must include a special character';
  if (form.address && form.address.length > 400) e.address = 'Address must not exceed 400 characters';
  return e;
};

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.token, data.user);
      toast.success('Account created successfully!');
      navigate('/stores');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: '' });
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="brand-name">Store<span>Rate</span></div>
          <div className="brand-tagline">Community Rating Platform</div>
        </div>
        <h1 className="auth-headline">
          Join the<br />
          <span className="highlight">Community</span>
        </h1>
        <p className="auth-desc">
          Sign up to start rating your favourite stores and help others discover the best local businesses.
        </p>
        <div className="auth-features">
          <div className="auth-feature">
            <div className="auth-feature-icon">✦</div>
            <div className="auth-feature-text">Name: 20–60 characters</div>
          </div>
          <div className="auth-feature">
            <div className="auth-feature-icon">✦</div>
            <div className="auth-feature-text">Password: 8–16 chars, uppercase + special</div>
          </div>
          <div className="auth-feature">
            <div className="auth-feature-icon">✦</div>
            <div className="auth-feature-text">Address: max 400 characters</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-title">Create account</div>
        <div className="auth-form-subtitle">Fill in your details to get started</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full name ({form.name.length}/60)</label>
            <input
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Your full name (min 20 characters)"
              value={form.name}
              onChange={set('name')}
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password ({form.password.length}/16)</label>
            <input
              type="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="8–16 chars, uppercase + special"
              value={form.password}
              onChange={set('password')}
            />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Address (optional)</label>
            <textarea
              className={`form-input ${errors.address ? 'error' : ''}`}
              placeholder="Your address"
              rows={3}
              value={form.address}
              onChange={set('address')}
              style={{ resize: 'vertical' }}
            />
            {errors.address && <div className="form-error">{errors.address}</div>}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? <><span className="spinner" /> Creating…</> : 'Create Account'}
          </button>
        </form>

        <div className="divider" />
        <div className="text-center" style={{ fontSize: 14, color: 'var(--text2)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent2)', fontWeight: 600 }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}
