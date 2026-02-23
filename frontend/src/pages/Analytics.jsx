import React from 'react';
import { Link } from 'react-router-dom';
import { useWaste } from '../context/WasteContext';
import './Analytics.css';

function Analytics() {
  const { bins, analytics } = useWaste();
  
  const weeklyData = [145, 168, 152, 189, 201, 178, 132];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxValue = Math.max(...weeklyData);

  // Рассчитываем распределение по типам отходов на основе реальных данных
  const wasteBreakdown = {
    general: Math.round(bins.filter(b => b.fill > 30).length / bins.length * 100) || 45,
    recycling: Math.round(bins.filter(b => b.fill <= 30 && b.fill > 10).length / bins.length * 100) || 30,
    organic: Math.round(bins.filter(b => b.fill <= 10 && b.fill > 5).length / bins.length * 100) || 20,
    hazardous: Math.round(bins.filter(b => b.fill <= 5).length / bins.length * 100) || 5
  };

  return (
    <div className="analytics">
      <header className="analytics-header">
        <div className="logo-area">
          <h1>WasteTrack AI <span className="live-badge">ANALYTICS</span></h1>
          <span className="team-badge">Team PlusUltra</span>
        </div>
        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/map">Map View</Link>
          <Link to="/analytics" className="active">Analytics</Link>
        </nav>
        <div className="user-info">
          <span>Almaty, Kazakhstan</span>
          <button className="logout-btn" onClick={() => window.location.href = '/login'}>Logout</button>
        </div>
      </header>

      <main className="analytics-main">
        <div className="analytics-header-info">
          <h2>Analytics Dashboard</h2>
          <p className="last-updated">AI-powered insights · Auto-refresh every 5s</p>
        </div>

        {/* Stats Cards */}
        <div className="analytics-stats">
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
          <div className="stat-card">
            <span className="stat-value">{analytics.avgFillLevel}%</span>
            <span className="stat-label">Avg Fill Level</span>
          </div>
        </div>

        {/* Weekly Collection Chart */}
        <div className="chart-container">
          <h3>Weekly Collection Volume</h3>
          <p className="chart-subtitle">Tonnes collected per day</p>
          <div className="bar-chart">
            {weeklyData.map((value, index) => (
              <div key={index} className="chart-bar-wrapper">
                <div 
                  className="chart-bar"
                  style={{
                    height: `${(value / maxValue) * 200}px`,
                    backgroundColor: `hsl(${index * 30}, 70%, 50%)`
                  }}
                >
                  <span className="bar-value">{value}</span>
                </div>
                <span className="bar-label">{days[index]}</span>
              </div>
            ))}
          </div>
          <div className="chart-footer">
            <span className="positive">+8.4% this week</span>
          </div>
        </div>

        {/* Waste Type Breakdown */}
        <div className="waste-breakdown">
          <h3>Waste Type Breakdown</h3>
          <p className="breakdown-subtitle">By container type (based on fill levels)</p>
          <div className="breakdown-list">
            <div className="breakdown-item">
              <span className="breakdown-label">General</span>
              <div className="breakdown-bar-container">
                <div className="breakdown-bar" style={{width: `${wasteBreakdown.general}%`, backgroundColor: '#666'}}></div>
              </div>
              <span className="breakdown-value">{wasteBreakdown.general}%</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Recycling</span>
              <div className="breakdown-bar-container">
                <div className="breakdown-bar" style={{width: `${wasteBreakdown.recycling}%`, backgroundColor: '#4CAF50'}}></div>
              </div>
              <span className="breakdown-value">{wasteBreakdown.recycling}%</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Organic</span>
              <div className="breakdown-bar-container">
                <div className="breakdown-bar" style={{width: `${wasteBreakdown.organic}%`, backgroundColor: '#FF9800'}}></div>
              </div>
              <span className="breakdown-value">{wasteBreakdown.organic}%</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Hazardous</span>
              <div className="breakdown-bar-container">
                <div className="breakdown-bar" style={{width: `${wasteBreakdown.hazardous}%`, backgroundColor: '#f44336'}}></div>
              </div>
              <span className="breakdown-value">{wasteBreakdown.hazardous}%</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Analytics;