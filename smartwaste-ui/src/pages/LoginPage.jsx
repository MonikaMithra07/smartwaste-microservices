import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trash2, Lock, Mail } from 'lucide-react';
import './AuthPages.css';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="auth-canvas">
      <div className="auth-card">
        <div className="auth-brand">
          <Trash2 size={32} color="#059669" />
          <h2>Municipal Waste Operations</h2>
          <p>Login with your credentials to access the API Gateway</p>
        </div>

        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>Email Address</label>
            <div className="field-box">
              <Mail size={18} color="#94a3b8" />
              <input
                type="email"
                placeholder="e.g. admin@waste.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="field-box">
              <Lock size={18} color="#94a3b8" />
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary-auth">
            {loading ? 'Authenticating via Gateway...' : 'Login'}
          </button>
        </form>

        <div className="auth-foot">
          Need an account? <Link to="/signup">Register here</Link>
        </div>
      </div>
    </div>
  );
};