import React, { useEffect, useState } from 'react';
import { binApi, collectionApi } from '../api/services';
import { Loading, ErrorState, StatusBadge } from '../components/common/UIComponents';
import { Trash2, AlertTriangle, Truck, CheckCircle2 } from 'lucide-react';
import './DashboardPage.css';

export const DashboardPage = () => {
  const [bins, setBins] = useState([]);
  const [dispatches, setDispatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [binRes, dispatchRes] = await Promise.all([
        binApi.getAllBins(),
        collectionApi.getAllDispatches().catch(() => ({ data: [] })),
      ]);
      setBins(binRes.data);
      setDispatches(dispatchRes.data);
    } catch (err) {
      setError('Unable to load dashboard telemetry via API Gateway.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (loading) return <Loading message="Loading telemetry & fleet overview..." />;
  if (error) return <ErrorState message={error} onRetry={loadDashboardData} />;

  const criticalBins = bins.filter((b) => b.currentFillPercentage >= 80);
  const normalBins = bins.filter((b) => b.currentFillPercentage < 80);

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>Municipal Operations Dashboard</h2>
        <button onClick={loadDashboardData} className="btn-refresh">Refresh Telemetry</button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <Trash2 size={24} color="#059669" />
          <div className="kpi-val">{bins.length}</div>
          <div className="kpi-label">Total Smart Bins</div>
        </div>
        <div className="kpi-card danger">
          <AlertTriangle size={24} color="#dc2626" />
          <div className="kpi-val">{criticalBins.length}</div>
          <div className="kpi-label">Critical / Overflow Bins</div>
        </div>
        <div className="kpi-card">
          <Truck size={24} color="#0284c7" />
          <div className="kpi-val">{dispatches.length}</div>
          <div className="kpi-label">Active Dispatches</div>
        </div>
        <div className="kpi-card">
          <CheckCircle2 size={24} color="#16a34a" />
          <div className="kpi-val">{normalBins.length}</div>
          <div className="kpi-label">Normal Status Bins</div>
        </div>
      </div>

      <div className="dashboard-columns">
        <div className="panel">
          <h3>Critical Collection Demands (&ge; 80% Fill)</h3>
          {criticalBins.length === 0 ? (
            <p className="clean-txt">All smart bins are currently within normal capacity.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bin Code</th>
                  <th>Coordinates</th>
                  <th>Fill %</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {criticalBins.map((bin) => (
                  <tr key={bin.id}>
                    <td><b>{bin.binCode}</b></td>
                    <td>{bin.latitude.toFixed(4)}, {bin.longitude.toFixed(4)}</td>
                    <td><b style={{ color: '#dc2626' }}>{bin.currentFillPercentage}%</b></td>
                    <td><StatusBadge status={bin.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="panel">
          <h3>Recent Fleet Dispatches</h3>
          {dispatches.length === 0 ? (
            <p className="clean-txt">No recent dispatch manifests recorded.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Truck</th>
                  <th>Driver</th>
                  <th>Assigned</th>
                  <th>Distance</th>
                </tr>
              </thead>
              <tbody>
                {dispatches.slice(0, 5).map((d) => (
                  <tr key={d.id}>
                    <td><b>{d.truckPlate}</b></td>
                    <td>{d.driverName}</td>
                    <td>{d.totalBinsAssigned} bins</td>
                    <td>{d.totalDistanceKm} km</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};