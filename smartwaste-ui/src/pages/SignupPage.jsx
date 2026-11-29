import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';
import './AuthPages.css';

export const SignupPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'CITIZEN',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await signup(formData);
    setLoading(false);

    if (res.success) {
      alert('Registration successful! Please login.');
      navigate('/login');
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="auth-canvas">
      <div className="auth-card">
        <div className="auth-brand">
          <Trash2 size={32} color="#059669" />
          <h2>Register Account</h2>
          <p>Sign up to receive a role-governed JWT from Auth-Service</p>
        </div>

        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="CITIZEN">CITIZEN</option>
              <option value="DRIVER">DRIVER</option>
              <option value="OPERATOR">OPERATOR</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn-primary-auth">
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <div className="auth-foot">
          Already registered? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};