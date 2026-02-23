import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('admin@ecowaste.ai');
  const [password, setPassword] = useState('demo123');
  const [remember, setRemember] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo login - всегда успешный
    localStorage.setItem('token', 'demo-token-123');
    localStorage.setItem('user', JSON.stringify({
      name: 'Demo User',
      role: 'admin',
      team: 'PlusUltra'
    }));
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>WasteTrack AI</h1>
          <p className="subtitle">Smart Waste Management Platform</p>
        </div>
        
        <div className="features">
          <div className="feature">🔑 AI-optimized collection routes</div>
          <div className="feature">🔑 Real-time fill-level monitoring</div>
          <div className="feature">🔑 Smart overfill alerts</div>
          <div className="feature">🔑 CO₂ savings analytics</div>
        </div>

        <form onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          
          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group checkbox">
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Keep me signed in
            </label>
          </div>
          
          <button type="submit" className="signin-btn">
            Sign in →
          </button>
        </form>
        
        <p className="demo-note">
          Demo credentials pre-filled — just click Sign in
        </p>
      </div>
    </div>
  );
}

export default Login;