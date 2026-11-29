import React, { useEffect, useState, useRef } from 'react';
import { routeApi } from '../api/services';
import { Loading, ErrorState } from '../components/common/UIComponents';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const DEPOT_COORDS = [16.4400, 80.6200];

export const RoutePage = () => {
  const [routeData, setRouteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const polylineRef = useRef(null);
  const markersRef = useRef([]);

  const loadRoute = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await routeApi.getOptimizedRoute(DEPOT_COORDS[0], DEPOT_COORDS[1]);
      setRouteData(res.data);
    } catch {
      setError('Unable to fetch TSP optimized route from Route Service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoute();
  }, []);

  useEffect(() => {
    if (!loading && mapRef.current && !mapInstanceRef.current) {
      const map = L.map(mapRef.current).setView(DEPOT_COORDS, 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

      L.circleMarker(DEPOT_COORDS, {
        radius: 10,
        color: '#0284c7',
        fillColor: '#38bdf8',
        fillOpacity: 1,
      }).bindPopup('<b>Central Municipal Depot</b>').addTo(map);

      mapInstanceRef.current = map;
    }

    if (mapInstanceRef.current && routeData?.pickupSequence) {
      markersRef.current.forEach((m) => mapInstanceRef.current.removeLayer(m));
      markersRef.current = [];

      if (polylineRef.current) {
        mapInstanceRef.current.removeLayer(polylineRef.current);
      }

      const path = [DEPOT_COORDS];
      routeData.pickupSequence.forEach((b) => {
        path.push([b.latitude, b.longitude]);
        const m = L.circleMarker([b.latitude, b.longitude], {
          radius: 8,
          color: '#ef4444',
          fillColor: '#ef4444',
          fillOpacity: 0.9,
        }).bindPopup(`<b>${b.binCode}</b><br>Fill: ${b.currentFillPercentage}%`).addTo(mapInstanceRef.current);
        markersRef.current.push(m);
      });
      path.push(DEPOT_COORDS);

      polylineRef.current = L.polyline(path, { color: '#dc2626', weight: 4, dashArray: '6, 8' }).addTo(mapInstanceRef.current);
    }
  }, [loading, routeData]);

  if (loading) return <Loading message="Computing shortest collection path via TSP heuristic..." />;
  if (error) return <ErrorState message={error} onRetry={loadRoute} />;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>Route Optimization (Greedy TSP)</h2>
        <button onClick={loadRoute} className="btn-refresh">Recalculate Route</button>
      </div>

      <div style={{ display: 'flex', gap: '20px', height: '520px' }}>
        <div ref={mapRef} style={{ flex: 2, borderRadius: '8px', border: '1px solid #cbd5e1' }} />

        <div className="panel" style={{ flex: 1, overflowY: 'auto' }}>
          <h3>Route Summary</h3>
          <p>Distance: <b>{routeData?.totalDistanceKm} km</b></p>
          <p>Total Pickups: <b>{routeData?.totalCriticalBins}</b></p>

          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Pickup Sequence</h4>
          <ol style={{ paddingLeft: '20px', fontSize: '0.85rem', color: '#334155' }}>
            <li><b>Municipal Depot</b> (Start)</li>
            {routeData?.pickupSequence?.map((b) => (
              <li key={b.id} style={{ margin: '6px 0' }}>
                <b>{b.binCode}</b> ({b.currentFillPercentage}% full)
              </li>
            ))}
            <li><b>Municipal Depot</b> (Return)</li>
          </ol>
        </div>
      </div>
    </div>
  );
};