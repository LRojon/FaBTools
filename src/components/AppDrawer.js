import React from 'react';

export default function AppDrawer({ apps, onSelectApp }) {
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ] : [185, 28, 28];
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem',
      backgroundColor: '#0F172A',
      color: '#f3f4f6',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{
          fontSize: '2rem',
          fontFamily: 'Cinzel, serif',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #F59E0B 0%, #B91C1C 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          margin: 0,
          marginBottom: '0.5rem'
        }}>
          FabTools
        </h1>
        <p style={{ color: '#9ca3af', marginTop: '0.5rem', margin: 0 }}>
          Flesh & Blood Companion Apps
        </p>
      </div>

      {/* Grille d'applications */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '2rem',
        maxWidth: '600px',
        width: '100%'
      }}>
        {apps.map(app => {
          const Icon = app.icon;
          return (
            <button
              key={app.id}
              onClick={() => onSelectApp(app.id)}
              style={{
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.5rem',
                borderRadius: '16px',
                background: 'rgba(31, 41, 55, 0.5)',
                border: '1px solid rgba(185, 28, 28, 0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                textAlign: 'center',
                color: 'inherit',
                fontFamily: 'inherit',
                fontSize: 'inherit'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(185, 28, 28, 0.1)';
                e.currentTarget.style.borderColor = app.color;
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(31, 41, 55, 0.5)';
                e.currentTarget.style.borderColor = 'rgba(185, 28, 28, 0.2)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {/* Icône */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '12px',
                background: app.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 10px 25px -5px rgba(${hexToRgb(app.color).join(', ')}, 0.3)`
              }}>
                <Icon size={40} color="white" />
              </div>

              {/* Nom */}
              <span style={{
                fontWeight: '600',
                fontSize: '1.125rem',
                color: 'white'
              }}>
                {app.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        position: 'fixed',
        bottom: '1rem',
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '0.875rem'
      }}>
        <p>Made with ❤️ for Flesh and Blood players</p>
      </div>
    </div>
  );
}
