import React from 'react';
import { Home } from 'lucide-react';

export default function AppWrapper({ app, children, onBack }) {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh',
      width: '100%',
      backgroundColor: '#0F172A',
      overflow: 'hidden'
    }}>
      {/* Header de navigation minimaliste */}
      <header style={{
        background: 'rgba(17, 24, 39, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: 'solid 1px #fff2',
        padding: '0.5rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 50,
        flexShrink: 0,
        minHeight: '48px'
      }}>
        <button
          onClick={onBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            textDecoration: 'none',
            color: '#9ca3af',
            transition: 'color 0.3s',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontFamily: 'inherit',
            fontSize: '0.875rem',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#F59E0B'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
        >
          <Home size={18} />
          <span>Retour</span>
        </button>

        <h2 style={{
          fontSize: '1rem',
          fontFamily: 'Cinzel, serif',
          fontWeight: '600',
          color: app.color,
          margin: 0,
          letterSpacing: '0.05em'
        }}>
          {app.name}
        </h2>

        <div style={{ width: '60px' }} /> {/* Spacer pour centrer le titre */}
      </header>

      {/* Contenu de l'app - utilise flex pour remplir l'espace restant */}
      <main style={{ 
        flex: 1, 
        height: 'calc(100vh - 48px)',
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {children}
      </main>
    </div>
  );
}
