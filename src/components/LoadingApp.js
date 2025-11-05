import React from 'react';

export default function LoadingApp({ appName }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '1rem',
      backgroundColor: '#0F172A',
      color: '#f3f4f6'
    }}>
      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
      <div style={{
        width: '60px',
        height: '60px',
        border: '3px solid rgba(185, 28, 28, 0.2)',
        borderTop: '3px solid #B91C1C',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <p style={{ color: '#9ca3af' }}>Chargement de {appName}...</p>
    </div>
  );
}
