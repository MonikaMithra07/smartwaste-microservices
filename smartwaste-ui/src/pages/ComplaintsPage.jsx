import React, { useState } from 'react';
import { EmptyState } from '../components/common/UIComponents';

export const ComplaintsPage = () => {
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-wrap">
      <h2>Citizen Complaint Portal</h2>
      <div className="panel" style={{ maxWidth: '600px' }}>
        <h3>Report Damaged or Overflowing Bin</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <textarea
            rows={4}
            required
            placeholder="Provide location details and describe the issue..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <button type="submit" className="btn-refresh" style={{ alignSelf: 'flex-start' }}>
            Submit Issue
          </button>
        </form>
        {submitted && <p style={{ color: '#059669', fontWeight: 600, marginTop: '12px' }}>Complaint recorded successfully (Citizen Service Contract Ready).</p>}
      </div>

      <EmptyState title="No complaints filed yet" subtitle="Your reported issues will be tracked here." />
    </div>
  );
};