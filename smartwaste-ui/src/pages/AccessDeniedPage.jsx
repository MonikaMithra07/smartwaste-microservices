import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export const AccessDeniedPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <ShieldAlert size={56} color="#ef4444" />
      <h2 style={{ margin: '16px 0 8px', color: '#1e293b' }}>403 - Access Forbidden</h2>
      <p style={{ color: '#64748b', maxWidth: '420px', margin: '0 0 20px' }}>
        Your account role does not have authorization to access this microservice resource.
      </p>
      <Link to="/dashboard" style={{ padding: '8px 18px', background: '#059669', color: 'white', borderRadius: '6px', textDecoration: 'none', fontWeight: 600 }}>
        Return to Dashboard
      </Link>
    </div>
  );
};