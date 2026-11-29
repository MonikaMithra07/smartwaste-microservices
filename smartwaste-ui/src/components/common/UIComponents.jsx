import React from 'react';
import { Loader2, AlertCircle, Inbox } from 'lucide-react';

export const Loading = ({ message = 'Loading data...' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
    <Loader2 className="animate-spin" size={32} color="#10b981" />
    <p style={{ marginTop: '12px', color: '#64748b', fontSize: '0.9rem' }}>{message}</p>
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px', background: '#fef2f2', borderRadius: '8px', border: '1px solid #fecaca' }}>
    <AlertCircle size={32} color="#ef4444" />
    <p style={{ marginTop: '8px', color: '#b91c1c', fontWeight: '500' }}>{message}</p>
    {onRetry && (
      <button onClick={onRetry} style={{ marginTop: '12px', padding: '6px 16px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Retry
      </button>
    )}
  </div>
);

export const EmptyState = ({ title = 'No records found', subtitle = 'There is currently no data available.' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
    <Inbox size={36} color="#94a3b8" />
    <h4 style={{ margin: '12px 0 4px', color: '#334155' }}>{title}</h4>
    <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>{subtitle}</p>
  </div>
);

export const StatusBadge = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'CRITICAL':
      case 'OVERFLOW':
        return { bg: '#fee2e2', text: '#b91c1c' };
      case 'WARNING':
        return { bg: '#fef3c7', text: '#b45309' };
      case 'NORMAL':
      case 'COMPLETED':
        return { bg: '#dcfce7', text: '#15803d' };
      case 'DISPATCHED':
      case 'IN_PROGRESS':
        return { bg: '#e0f2fe', text: '#0369a1' };
      default:
        return { bg: '#f1f5f9', text: '#475569' };
    }
  };
  const { bg, text } = getStyle();
  return (
    <span style={{ backgroundColor: bg, color: text, padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.5px' }}>
      {status}
    </span>
  );
};