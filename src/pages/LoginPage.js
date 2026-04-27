import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      toast.success('Welcome back!');
      const role = data.user.role;
      if (role === 'admin') navigate('/admin/dashboard');
      else if (role === 'store_owner') navigate('/store-owner/dashboard');
      else navigate('/stores');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="brand-name">Store<span>Rate</span></div>
          <div className="brand-tagline">Community Rating Platform</div>
        </div>
        <h1 className="auth-headline">
          Discover &amp; Rate<br />
          <span className="highlight">Local Stores</span>
        </h1>
        <p className="auth-desc">
          A unified platform where customers, store owners, and administrators collaborate through transparent ratings.
        </p>
        <div className="auth-features">
          <div className="auth-feature">
            <div className="auth-feature-icon">⭐</div>
            <div className="auth-feature-text">Rate stores 1–5 and help your community</div>
          </div>
          <div className="auth-feature">
            <div className="auth-feature-icon">🏪</div>
            <div className="auth-feature-text">Store owners track performance in real-time</div>
          </div>
          <div className="auth-feature">
            <div className="auth-feature-icon">🛡️</div>
            <div className="auth-feature-text">Admins maintain platform integrity</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-title">Welcome back</div>
        <div className="auth-form-subtitle">Sign in to your account to continue</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? <><span className="spinner" /> Signing in…</> : 'Sign In'}
          </button>
        </form>

        <div className="divider" />
        <div className="text-center" style={{ fontSize: 14, color: 'var(--text2)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent2)', fontWeight: 600 }}>Create one</Link>
        </div>

        <div style={{ marginTop: 24, padding: 14, background: 'var(--bg)', borderRadius: 8, border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 6 }}>DEFAULT ADMIN</div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>admin@storerating.com / Admin@123</div>
        </div>
      </div>
    </div>
  );
}
