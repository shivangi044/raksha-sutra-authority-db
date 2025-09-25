import './App.css';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import NavBar from './components/NavBar.jsx';

// Dummy data for demonstration
const dummyUsers = [
  { id: '0xA1B2C3', score: 85, lat: 28.61, lng: 77.23 },
  { id: '0xD4E5F6', score: 15, lat: 28.62, lng: 77.21 },
  { id: '0xG7H8I9', score: 45, lat: 28.60, lng: 77.25 },
  { id: '0xJ1K2L3', score: 10, lat: 28.63, lng: 77.22 },
];

function App() {
  const navigate = useNavigate();
  const [trackedId, setTrackedId] = useState(null);
  const [efirId, setEfirId] = useState(null);

  // Placeholder for heat map (replace with real map integration as needed)
  return (
    <div className="dashboard-container" style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#fafbfc', minHeight: '100vh' }}>
      <NavBar />
      <div style={{ padding: '2rem' }}>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Heat Map (Demo)</h3>
        <div style={{ 
          width: '100%', 
          height: 220, 
          background: '#e3e7ea', 
          borderRadius: 12, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          color: '#888', 
          marginBottom: 16,
          overflow: 'hidden'
        }}>
           <img 
             src="https://assets.grok.com/users/22c651bd-e09f-4841-9208-586b148bb1be/generated/dd7b1864-8b2d-4e18-be7a-894536f98a99/image.jpg" 
             alt="Heat map visualization" 
             style={{
               width: '100%',
               height: '100%',
               objectFit: 'cover',
               alignItems: 'center'
             }}
           /> 
        </div>
  </section>

      <section>
        <h3>User Safety Scores</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 4px #0001' }}>
          <thead>
            <tr style={{ background: '#f5f6fa' }}>
              <th style={{ padding: '0.75rem' }}>Decentralised ID</th>
              <th>Score</th>
              <th>Track</th>
              <th>eFIR</th>
            </tr>
          </thead>
          <tbody>
            {dummyUsers.map(user => (
              <tr key={user.id} style={{ background: user.score < 20 ? '#ffeaea' : undefined }}>
                <td style={{ padding: '0.75rem', color: user.score < 20 ? '#d32f2f' : '#222', fontWeight: user.score < 20 ? 'bold' : 'normal' }}>{user.id}</td>
                <td style={{ color: user.score < 20 ? '#d32f2f' : '#222', fontWeight: user.score < 20 ? 'bold' : 'normal' }}>{user.score}</td>
                <td>
                  <button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, padding: '0.4rem 1rem', cursor: 'pointer' }} onClick={() => setTrackedId(user.id)}>
                    Track
                  </button>
                </td>
                <td>
                  <button style={{ background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 4, padding: '0.4rem 1rem', cursor: 'pointer' }} onClick={() => setEfirId(user.id)}>
                    Register eFIR
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
  </section>

      {/* Tracking and eFIR modals (simple placeholder) */}
      {trackedId && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#0008', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setTrackedId(null)}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: 8, minWidth: 320 }} onClick={e => e.stopPropagation()}>
            <h4>Tracking ID: {trackedId}</h4>
            <p>Location and activity details would be shown here.</p>
            <button onClick={() => setTrackedId(null)} style={{ marginTop: 16, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, padding: '0.4rem 1rem', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
      {efirId && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#0008', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setEfirId(null)}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: 8, minWidth: 320 }} onClick={e => e.stopPropagation()}>
            <h4>eFIR Registered for ID: {efirId}</h4>
            <p>eFIR has been lodged and action is being taken</p>
            <button onClick={() => setEfirId(null)} style={{ marginTop: 16, background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 4, padding: '0.4rem 1rem', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default App;