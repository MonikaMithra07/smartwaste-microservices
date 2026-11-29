import React, { useEffect, useState } from 'react';
import { collectionApi } from '../api/services';
import { Loading, ErrorState, StatusBadge } from '../components/common/UIComponents';
import { Truck } from 'lucide-react';

export const CollectionPage = () => {
  const [dispatches, setDispatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDispatches = async () => {
    setLoading(true);
    try {
      const res = await collectionApi.getAllDispatches();
      setDispatches(res.data);
    } catch {
      setError('Unable to load collection manifests via Gateway.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDispatches();
  }, []);

  const handleAssign = async () => {
    try {
      await collectionApi.assignDispatch('AP-16-TX-1001', 'Driver Ramesh');
      alert('New Dispatch Order created!');
      fetchDispatches();
    } catch {
      alert('Failed to dispatch vehicle.');
    }
  };

  if (loading) return <Loading message="Loading fleet manifests..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDispatches} />;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>Collection & Dispatch Management</h2>
        <button onClick={handleAssign} className="btn-refresh" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Truck size={16} /> Auto-Dispatch Next Route
        </button>
      </div>

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Vehicle Number</th>
              <th>Assigned Driver</th>
              <th>Bins to Collect</th>
              <th>Total Distance</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {dispatches.map((d) => (
              <tr key={d.id}>
                <td>#{d.id}</td>
                <td><b>{d.truckPlate}</b></td>
                <td>{d.driverName}</td>
                <td>{d.totalBinsAssigned} bins</td>
                <td>{d.totalDistanceKm} km</td>
                <td><StatusBadge status={d.status} /></td>
                <td>{d.createdAt ? new Date(d.createdAt).toLocaleString() : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};