import React from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  ArrowRight,
  Activity,
  Zap,
  GitFork,
  Truck,
  MessageSquare,
} from 'lucide-react';
import './LandingPage.css';

export const LandingPage = () => {
  return (
    <div className="landing-root">
      {/* Top Navbar */}
      <header className="lp-navbar">
        <Link to="/" className="lp-brand">
          <div className="lp-brand-icon">
            <Trash2 size={20} />
          </div>
          <span className="lp-brand-title">SmartWaste</span>
        </Link>

        <div className="lp-nav-links">
          <a href="#features" className="lp-nav-link">Features</a>
          <a href="#about" className="lp-nav-link">About</a>
          <Link to="/login" className="lp-btn-login">Login</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="lp-hero-section">
        <div className="lp-hero-left">
          <div className="lp-pill-badge">
            PS037 · Team PS37-S-06-03
          </div>

          <h1 className="lp-hero-title">
            Municipal Smart Waste Telemetry & Route Optimization System
          </h1>

          <p className="lp-hero-sub">
            Condition-aware waste collection through smart-bin telemetry, collection prioritization and optimized routing.
          </p>

          <div className="lp-hero-cta">
            <Link to="/login" className="lp-btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <a href="#features" className="lp-btn-secondary">
              Explore System
            </a>
          </div>
        </div>

        {/* Hero Right Preview Card */}
        <div className="lp-hero-preview-card">
          <div className="lp-preview-caption">System Overview</div>

          {/* Workflow badges */}
          <div className="lp-flow-container">
            <div className="lp-flow-row">
              <span className="lp-flow-tag">Smart Bin</span>
              <span className="lp-flow-arrow">→</span>
              <span className="lp-flow-tag">Telemetry</span>
              <span className="lp-flow-arrow">→</span>
              <span className="lp-flow-tag">Collection Priority</span>
              <span className="lp-flow-arrow">→</span>
            </div>
            <div className="lp-flow-row">
              <span className="lp-flow-tag">Route Optimization</span>
              <span className="lp-flow-arrow">→</span>
              <span className="lp-flow-tag">Vehicle Assignment</span>
            </div>
          </div>

          {/* Bin Cards: B001, B003, B002 */}
          <div className="lp-bins-row">
            {/* Bin 1 */}
            <div className="lp-bin-box">
              <span className="lp-bin-id">B001</span>
              <div className="lp-bin-graphic">
                <div className="lp-bin-fill normal" style={{ height: '42%' }} />
              </div>
              <span className="lp-bin-pct">42%</span>
              <span className="lp-bin-status normal">Normal</span>
            </div>

            {/* Bin 2 */}
            <div className="lp-bin-box">
              <span className="lp-bin-id">B003</span>
              <div className="lp-bin-graphic">
                <div className="lp-bin-fill critical" style={{ height: '94%' }} />
              </div>
              <span className="lp-bin-pct">94%</span>
              <span className="lp-bin-status critical">Critical</span>
            </div>

            {/* Bin 3 */}
            <div className="lp-bin-box">
              <span className="lp-bin-id">B002</span>
              <div className="lp-bin-graphic">
                <div className="lp-bin-fill warning" style={{ height: '78%' }} />
              </div>
              <span className="lp-bin-pct">78%</span>
              <span className="lp-bin-status warning">Warning</span>
            </div>
          </div>
        </div>
      </section>

      {/* System Features Grid */}
      <section id="features" className="lp-features-section">
        <div className="lp-features-header">
          <h2>System Features</h2>
          <p>Eight microservices powering the complete waste management lifecycle</p>
        </div>

        <div className="lp-features-grid">
          {/* Card 1 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <Activity size={20} />
            </div>
            <h3>Real-Time Bin Monitoring</h3>
            <p>IoT sensors stream fill-level telemetry every 5 minutes.</p>
          </div>

          {/* Card 2 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <Zap size={20} />
            </div>
            <h3>Demand-Based Collection</h3>
            <p>Collection requests triggered automatically at threshold fill levels.</p>
          </div>

          {/* Card 3 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <GitFork size={20} />
            </div>
            <h3>Route Optimization</h3>
            <p>Greedy nearest-neighbor routing minimizes distance and fuel.</p>
          </div>

          {/* Card 4 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <Truck size={20} />
            </div>
            <h3>Vehicle Management</h3>
            <p>Fleet assignment, driver tracking, and capacity planning.</p>
          </div>

          {/* Card 5 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <MessageSquare size={20} />
            </div>
            <h3>Citizen Reporting</h3>
            <p>Citizens submit waste complaints via the portal for rapid response.</p>
          </div>

          {/* Card 6 */}
          <div className="lp-feature-card">
            <div className="lp-feature-icon">
              <Trash2 size={20} />
            </div>
            <h3>Smart Bin Telemetry</h3>
            <p>Device health, fill levels, and timestamps in a unified dashboard.</p>
          </div>
        </div>
      </section>
    </div>
  );
};