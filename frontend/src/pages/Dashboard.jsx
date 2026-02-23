import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWaste } from '../context/WasteContext';
import './Dashboard.css';

function Dashboard() {
  const { bins, trucks, analytics, optimizeRoutes } = useWaste();
  const [route, setRoute] = useState({ distance: 18.4, stops: 0 });

  // Обновляем информацию о маршруте при изменении данных
  useEffect(() => {
    const activeTrucks = trucks.filter(t => t.status === 'active');
    const totalStops = activeTrucks.reduce((acc, t) => acc + t.route.length, 0);
    setRoute(prev => ({
      ...prev,
      stops: totalStops
    }));
  }, [trucks]);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="logo-area">
          <h1>WasteTrack AI <span className="live-badge">LIVE</span></h1>
          <span className="team-badge">Team PlusUltra</span>
        </div>
        <nav>
          <Link to="/dashboard" className="active">Dashboard</Link>
          <Link to="/map">Map View</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>
        <div className="user-info">
          <span>Almaty, Kazakhstan</span>
          <button className="logout-btn" onClick={() => window.location.href = '/login'}>Logout</button>
        </div>
      </header>

      <main>
        {/* Route Card */}
        <div className="route-card">
          <h3>Today's Optimized Route</h3>
          <div className="route-info">
            <span className="distance">{route.distance} km</span>
            <span className="stops">· {route.stops} stops</span>
          </div>
          <div className="route-bins">
            {trucks.map(truck => 
              truck.route.map(binId => {
                const bin = bins.find(b => b.id === binId);
                return bin ? (
                  <div key={binId} className="bin-marker" style={{ borderLeft: `3px solid ${truck.color}` }}>
                    <span className="bin-id">{binId}</span>
                    <span className="bin-level">{Math.round(bin.fill)}%</span>
                    <small className="truck-name" style={{ color: truck.color }}>{truck.name}</small>
                  </div>
                ) : null;
              })
            )}
          </div>
          <button className="optimize-btn-small" onClick={optimizeRoutes}>
            🔄 Пересчитать маршруты
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{analytics.totalContainers}</span>
            <span className="stat-label">Total Containers</span>
            <span className="stat-change positive">+{analytics.newContainers} this month</span>
          </div>
          
          <div className="stat-card">
            <span className="stat-value">{analytics.overfilled}</span>
            <span className="stat-label">Overfilled (80%)</span>
            <span className="stat-change positive">{analytics.overfilledChange} since yesterday</span>
          </div>
          
          <div className="stat-card">
            <span className="stat-value">{analytics.co2Saved} kg</span>
            <span className="stat-label">CO₂ Saved Today</span>
            <span className="stat-change positive">+{analytics.co2Percentage}% vs yesterday</span>
          </div>
          
          <div className="stat-card">
            <span className="stat-value">{analytics.activeRoutes}</span>
            <span className="stat-label">Active Routes</span>
            <span className="stat-change">{analytics.completingRoutes} completing soon</span>
          </div>

          <div className="stat-card">
            <span className="stat-value">{analytics.collectionsToday}</span>
            <span className="stat-label">Collections Today</span>
          </div>

          <div className="stat-card">
            <span className="stat-value">{analytics.efficiencyRate}%</span>
            <span className="stat-label">Efficiency Rate</span>
          </div>
        </div>

        {/* Bins Grid */}
        <h3 className="section-title">Bin Status (Auto-updates every 5s)</h3>
        <div className="bins-grid">
          {bins.map(bin => {
            const assignedTruck = trucks.find(t => t.route.includes(bin.id));
            return (
              <div key={bin.id} className="bin-card">
                <div className="bin-header">
                  <span className="bin-id">Bin {bin.id}</span>
                  <span className="bin-district">{bin.district}</span>
                </div>
                <div className="fill-level-container">
                  <div 
                    className="fill-bar" 
                    style={{ 
                      width: `${bin.fill}%`,
                      backgroundColor: bin.fill > 80 ? 'var(--danger-color)' : 
                                     bin.fill > 50 ? 'var(--warning-color)' : 'var(--success-color)'
                    }}
                  />
                  <span className="fill-percentage">{Math.round(bin.fill)}%</span>
                </div>
                {assignedTruck && (
                  <div className="bin-assignment" style={{ color: assignedTruck.color }}>
                    🚛 {assignedTruck.name}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;