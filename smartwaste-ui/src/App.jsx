import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, RoleProtectedRoute } from './components/auth/RouteGuards';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { API_BASE_URL } from './api/endpoints';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { DashboardPage } from './pages/DashboardPage';
import { BinPage } from './pages/BinPage';
import { RoutePage } from './pages/RoutePage';
import { CollectionPage } from './pages/CollectionPage';
import { ComplaintsPage } from './pages/ComplaintsPage';
import { AccessDeniedPage } from './pages/AccessDeniedPage';

function App() {
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'OPTIONS',
    }).catch(() => {});
  }, []);

  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/403" element={<AccessDeniedPage />} />

      {/* Authenticated Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Admin & Operator Modules */}
          <Route element={<RoleProtectedRoute allowedRoles={['ADMIN', 'OPERATOR']} />}>
            <Route path="/bins" element={<BinPage />} />
            <Route path="/telemetry" element={<BinPage />} />
            <Route path="/vehicles" element={<CollectionPage />} />
          </Route>

          {/* Route Optimization */}
          <Route element={<RoleProtectedRoute allowedRoles={['ADMIN', 'OPERATOR', 'DRIVER']} />}>
            <Route path="/routes" element={<RoutePage />} />
            <Route path="/collections" element={<CollectionPage />} />
          </Route>

          {/* Citizen Modules */}
          <Route element={<RoleProtectedRoute allowedRoles={['ADMIN', 'OPERATOR', 'CITIZEN']} />}>
            <Route path="/complaints" element={<ComplaintsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;