import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Trash2,
  Activity,
  CalendarCheck,
  MapPin,
  Truck,
  MessageSquareWarning,
  Users,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import './DashboardLayout.css';

export const DashboardLayout = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'OPERATOR', 'DRIVER', 'CITIZEN'] },
    { label: 'Bins', path: '/bins', icon: Trash2, roles: ['ADMIN', 'OPERATOR'] },
    { label: 'Telemetry', path: '/telemetry', icon: Activity, roles: ['ADMIN', 'OPERATOR'] },
    { label: 'Collections', path: '/collections', icon: CalendarCheck, roles: ['ADMIN', 'OPERATOR', 'DRIVER'] },
    { label: 'Routes', path: '/routes', icon: MapPin, roles: ['ADMIN', 'OPERATOR', 'DRIVER'] },
    { label: 'Vehicles', path: '/vehicles', icon: Truck, roles: ['ADMIN', 'OPERATOR'] },
    { label: 'Complaints', path: '/complaints', icon: MessageSquareWarning, roles: ['ADMIN', 'OPERATOR', 'CITIZEN'] },
    { label: 'Users', path: '/users', icon: Users, roles: ['ADMIN'] },
    { label: 'Profile', path: '/profile', icon: User, roles: ['ADMIN', 'OPERATOR', 'DRIVER', 'CITIZEN'] },
  ];

  const allowedNav = navItems.filter((item) => item.roles.includes(role));

  return (
    <div className="layout-shell">
      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <Trash2 size={24} color="#10b981" />
            <div>
              <span className="brand-title">SmartWaste</span>
              <span className="brand-sub">Telemetry & SOA</span>
            </div>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="nav-menu">
          {allowedNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="top-header">
          <button className="hamburger" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="header-title">Municipal Waste Operations Portal</div>
          <div className="header-actions">
            <div className="gateway-pill">
              <span className="dot" /> Gateway: 8080
            </div>
            <div className="user-profile-badge">
              <div className="user-avatar">{user?.fullName ? user.fullName[0].toUpperCase() : 'U'}</div>
              <div className="user-meta">
                <span className="user-name">{user?.fullName || user?.email}</span>
                <span className="role-tag">{role}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="content-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
};