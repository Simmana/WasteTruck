import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { useWaste } from '../context/WasteContext';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Фикс для иконок Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Кастомные иконки для контейнеров
const getBinIcon = (fillLevel) => {
  const color = fillLevel > 80 ? '#ff4444' : fillLevel > 50 ? '#ffaa00' : '#00aa00';
  return L.divIcon({
    className: 'custom-bin-icon',
    html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);">${Math.round(fillLevel)}%</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};

function MapView() {
  const { bins, trucks, optimizeRoutes, assignBinToTruck, resetRoutes } = useWaste();
  const [mapCenter] = useState([43.2385, 76.8895]);
  const [selectedTruck, setSelectedTruck] = useState('T001');
  const [routeLines, setRouteLines] = useState([]);

  // Обновляем линии маршрутов при изменении данных
  useEffect(() => {
    const lines = [];
    trucks.forEach(truck => {
      if (truck.route.length > 0) {
        const points = [];
        // Добавляем начальную точку (центр города)
        points.push([43.2385, 76.8895]);
        
        // Добавляем точки контейнеров в маршруте
        truck.route.forEach(binId => {
          const bin = bins.find(b => b.id === binId);
          if (bin) points.push([bin.lat, bin.lng]);
        });
        
        // Добавляем конечную точку (возврат на базу)
        points.push([43.2385, 76.8895]);
        
        lines.push({
          points,
          color: truck.color,
          truckId: truck.id
        });
      }
    });
    setRouteLines(lines);
  }, [bins, trucks]);

  return (
    <div className="map-view">
      <header className="map-header">
        <div className="logo-area">
          <h1>WasteTrack AI <span className="live-badge">MAP</span></h1>
          <span className="team-badge">Team PlusUltra</span>
        </div>
        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/map" className="active">Map View</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>
        <div className="user-info">
          <span>Almaty, Kazakhstan</span>
          <button className="logout-btn" onClick={() => window.location.href = '/login'}>Logout</button>
        </div>
      </header>

      <main className="map-main">
        <div className="map-controls">
          <div className="trucks-panel">
            <h3>🚛 Мусоровозы (3)</h3>
            <div className="trucks-list">
              {trucks.map(truck => (
                <div 
                  key={truck.id} 
                  className={`truck-item ${selectedTruck === truck.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTruck(truck.id)}
                >
                  <div className="truck-header">
                    <span className="truck-name" style={{ color: truck.color }}>{truck.name}</span>
                    <span className={`truck-status ${truck.status}`}>
                      {truck.status === 'active' ? '🚦 В пути' : '✅ Свободен'}
                    </span>
                  </div>
                  <div className="truck-route">
                    <small>
                      Маршрут: {truck.route.length > 0 ? truck.route.join(' → ') : 'не назначен'}
                    </small>
                  </div>
                  <div className="truck-stats">
                    <span>📦 {truck.route.length} контейнеров</span>
                    {truck.route.length > 0 && (
                      <span>📏 {Math.round(truck.route.length * 1.5)} км</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="action-buttons">
              <button className="optimize-btn" onClick={optimizeRoutes}>
                🤖 AI Оптимизация маршрутов
              </button>
              <button className="reset-btn" onClick={resetRoutes}>
                🗑️ Сбросить маршруты
              </button>
            </div>
          </div>

          <div className="bins-panel">
            <h3>🗑️ Контейнеры ({bins.length})</h3>
            <div className="bins-list">
              {bins.map(bin => {
                const assignedTruck = trucks.find(t => t.route.includes(bin.id));
                return (
                  <div key={bin.id} className="bin-control-item">
                    <div className="bin-info">
                      <span className="bin-id">{bin.id}</span>
                      <span className="bin-fill" style={{ 
                        color: bin.fill > 80 ? '#ff4444' : bin.fill > 50 ? '#ffaa00' : '#00aa00',
                        fontWeight: 'bold'
                      }}>
                        {Math.round(bin.fill)}%
                      </span>
                      <span className="bin-address">{bin.address}</span>
                      {assignedTruck && (
                        <span className="bin-assigned" style={{ color: assignedTruck.color }}>
                          🚛 {assignedTruck.name}
                        </span>
                      )}
                    </div>
                    <div className="bin-actions">
                      <select 
                        onChange={(e) => assignBinToTruck(bin.id, e.target.value)}
                        value={assignedTruck?.id || ''}
                      >
                        <option value="">Назначить грузовик</option>
                        {trucks.map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="map-container">
          <MapContainer 
            center={mapCenter} 
            zoom={13} 
            style={{ height: '600px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* Маркеры контейнеров */}
            {bins.map(bin => (
              <Marker 
                key={bin.id}
                position={[bin.lat, bin.lng]}
                icon={getBinIcon(bin.fill)}
              >
                <Popup>
                  <div className="bin-popup">
                    <strong>Контейнер {bin.id}</strong><br/>
                    Заполнен: {Math.round(bin.fill)}%<br/>
                    Район: {bin.district}<br/>
                    Адрес: {bin.address}<br/>
                    {bin.fill > 80 && <span style={{color: '#ff4444'}}>⚠️ Требуется срочный вывоз!</span>}
                    {trucks.find(t => t.route.includes(bin.id)) && (
                      <span style={{color: '#4CAF50'}}>✅ Назначен на вывоз</span>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
            
            {/* Линии маршрутов */}
            {routeLines.map((line, index) => (
              <Polyline 
                key={`${line.truckId}-${index}`}
                positions={line.points}
                color={line.color}
                weight={4}
                opacity={0.7}
                dashArray={line.truckId === selectedTruck ? null : '5, 10'}
              />
            ))}
          </MapContainer>
        </div>

        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff4444' }}></span>
            <span>Срочный вывоз (&gt;80%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ffaa00' }}></span>
            <span>Средний уровень (50-80%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#00aa00' }}></span>
            <span>Низкий уровень (&lt;50%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-line" style={{ borderColor: '#ff4444' }}></span>
            <span>Маршрут грузовика 1</span>
          </div>
          <div className="legend-item">
            <span className="legend-line" style={{ borderColor: '#4CAF50' }}></span>
            <span>Маршрут грузовика 2</span>
          </div>
          <div className="legend-item">
            <span className="legend-line" style={{ borderColor: '#2196F3' }}></span>
            <span>Маршрут грузовика 3</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MapView;