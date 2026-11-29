import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/services';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [authError, setAuthError] = useState(null);

  // If axios catches a 401 (token expired), this clears everything
  useEffect(() => {
    const handleAuthExpired = () => {
      setToken(null);
      setUser(null);
      setAuthError('Session expired or unauthorized. Please log in again.');
    };
    window.addEventListener('auth-expired', handleAuthExpired);
    return () => window.removeEventListener('auth-expired', handleAuthExpired);
  }, []);

  // Login handler connected to backend Gateway
  const login = async (email, password) => {
    setAuthError(null);
    try {
      const res = await authApi.login({ email, password });
      const { token: jwtToken, role, userId, fullName } = res.data;
      
      const userData = { email, role, userId, fullName };
      setToken(jwtToken);
      setUser(userData);

      localStorage.setItem('token', jwtToken);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, role };
    } catch (err) {
      const message = err.response?.data?.error || err.message || 'Login failed';
      setAuthError(message);
      return { success: false, message };
    }
  };

  // Signup handler connected to backend Gateway
  const signup = async (data) => {
    setAuthError(null);
    try {
      await authApi.signup(data);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || err.message || 'Registration failed';
      return { success: false, message };
    }
  };

  // Clean logout
  const logout = () => {
    setToken(null);
    setUser(null);
    setAuthError(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Check role authorization
  const hasRole = (allowedRoles) => {
    if (!user || !user.role) return false;
    if (typeof allowedRoles === 'string') return user.role === allowedRoles;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        role: user?.role || null,
        isAuthenticated: !!token,
        login,
        signup,
        logout,
        hasRole,
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);