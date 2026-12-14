import React, { useState } from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';

export default function AuthModal({ mode, onClose, onSwitchMode }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  if (!mode) return null;

  const isLogin = mode === 'login';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    const payload = isLogin
      ? { email: form.email, password: form.password }
      : { name: form.name, email: form.email, password: form.password };

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Authentication failed.' });
      } else {
        setStatus({ type: 'success', text: data.message });
        setForm({ name: '', email: '', password: '' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Could not connect to server. Please make sure backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal-backdrop" onClick={onClose}>
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="auth-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="auth-modal-tabs">
          <button
            type="button"
            className={isLogin ? 'active' : ''}
            onClick={() => {
              setStatus({ type: '', text: '' });
              onSwitchMode('login');
            }}
          >
            <LogIn size={15} /> Login
          </button>
          <button
            type="button"
            className={!isLogin ? 'active' : ''}
            onClick={() => {
              setStatus({ type: '', text: '' });
              onSwitchMode('register');
            }}
          >
            <UserPlus size={15} /> Register
          </button>
        </div>

        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 6 }}>
          {isLogin ? 'Welcome Back' : 'Create Partner Account'}
        </h3>
        <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: 18 }}>
          {isLogin ? 'Sign in to access your Softwave Technify dashboard.' : 'Register to start your journey with Softwave Technify.'}
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {status.text && <div className={`form-status ${status.type}`}>{status.text}</div>}

          <button type="submit" className="btn-submit-project" disabled={loading}>
            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}
