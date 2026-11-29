import React, { useEffect, useState } from 'react';
import { binApi } from '../api/services';
import { Loading, ErrorState, StatusBadge } from '../components/common/UIComponents';
import { Plus, Search } from 'lucide-react';

export const BinPage = () => {
  const [bins, setBins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [newBin, setNewBin] = useState({ binCode: '', latitude: 16.4430, longitude: 80.6220, currentFillPercentage: 0 });

  const fetchBins = async () => {
    setLoading(true);
    try {
      const res = await binApi.getAllBins();
      setBins(res.data);
    } catch {
      setError('Unable to fetch bins via API Gateway.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBins();
  }, []);

  const handleCreateBin = async (e) => {
    e.preventDefault();
    try {
      await binApi.createBin(newBin);
      setShowModal(false);
      setNewBin({ binCode: '', latitude: 16.4430, longitude: 80.6220, currentFillPercentage: 0 });
      fetchBins();
    } catch {
      alert('Failed to register bin via Gateway.');
    }
  };

  const filteredBins = bins.filter((b) =>
    b.binCode?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loading message="Loading bins..." />;
  if (error) return <ErrorState message={error} onRetry={fetchBins} />;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>Smart Bin Registry</h2>
        <button onClick={() => setShowModal(true)} className="btn-refresh" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <Plus size={16} /> Register New Bin
        </button>
      </div>

      <div style={{ display: 'flex', background: 'white', padding: '10px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', maxWidth: '350px' }}>
        <Search size={18} color="#94a3b8" />
        <input
          type="text"
          placeholder="Filter by Bin Code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ border: 'none', outline: 'none', marginLeft: '8px', width: '100%' }}
        />
      </div>

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Bin Identifier</th>
              <th>Latitude</th>
              <th>Longitude</th>
              <th>Fill Level</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBins.map((b) => (
              <tr key={b.id}>
                <td>#{b.id}</td>
                <td><b>{b.binCode}</b></td>
                <td>{b.latitude}</td>
                <td>{b.longitude}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '100px', background: '#e2e8f0', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                      <div style={{
                        width: `${Math.min(100, b.currentFillPercentage)}%`,
                        background: b.currentFillPercentage >= 80 ? '#ef4444' : '#10b981',
                        height: '100%'
                      }} />
                    </div>
                    <span>{b.currentFillPercentage}%</span>
                  </div>
                </td>
                <td><StatusBadge status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '8px', width: '380px' }}>
            <h3 style={{ margin: '0 0 16px' }}>Register Smart Bin</h3>
            <form onSubmit={handleCreateBin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Bin Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. BIN-201"
                  value={newBin.binCode}
                  onChange={(e) => setNewBin({ ...newBin, binCode: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Latitude</label>
                <input
                  type="number"
                  step="any"
                  required
                  value={newBin.latitude}
                  onChange={(e) => setNewBin({ ...newBin, latitude: parseFloat(e.target.value) })}
                  style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Longitude</label>
                <input
                  type="number"
                  step="any"
                  required
                  value={newBin.longitude}
                  onChange={(e) => setNewBin({ ...newBin, longitude: parseFloat(e.target.value) })}
                  style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '8px 14px', border: '1px solid #cbd5e1', background: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" className="btn-refresh">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};