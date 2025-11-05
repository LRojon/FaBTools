import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Upload } from 'lucide-react';
import { DataService } from '../services/database';

const BottomNavigation = () => {
  const location = useLocation();
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState('json');
  
  const isActive = (paths) => {
    return paths.some(path => {
      if (path === '/' && location.pathname === '/') return true;
      if (path !== '/' && location.pathname.startsWith(path)) return true;
      return false;
    });
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      if (data.tournaments && data.players) {
        // Importer les données
        localStorage.setItem('tournaments', JSON.stringify(data.tournaments));
        localStorage.setItem('players', JSON.stringify(data.players));
        
        alert('Import réussi ! Les données ont été restaurées.');
        window.location.reload();
      } else {
        alert('Format de fichier invalide');
      }
    } catch (error) {
      console.error('Erreur lors de l\'import:', error);
      alert('Erreur lors de l\'import du fichier');
    }
    
    event.target.value = '';
  };

  const handleExport = async () => {
    try {
      if (exportFormat === 'json') {
        await DataService.exportAll();
      } else if (exportFormat === 'qr') {
        // TODO: Implémenter export QR code
        alert('Export QR code - Fonctionnalité à implémenter');
      }
      setShowExportModal(false);
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      alert('Erreur lors de l\'export');
    }
  };

  return (
    <>
      <nav className="bottom-nav">
        {/* Tab Tournois */}
        <Link 
          to="/" 
          className={`nav-tab ${isActive(['/']) && !location.pathname.includes('/tournament/') ? 'active' : ''}`}
        >
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
            </svg>
          </div>
          <span className="nav-label">Tournois</span>
        </Link>
        
        {/* Tab Joueurs */}
        <Link 
          to="/players" 
          className={`nav-tab ${isActive(['/players']) ? 'active' : ''}`}
        >
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <span className="nav-label">Joueurs</span>
        </Link>

        {/* Espace central pour le FAB */}
        <div style={{ width: '60px' }}></div>

        {/* Button Import */}
        <label className="nav-tab" title="Importer les données" style={{ cursor: 'pointer' }}>
          <div className="nav-icon">
            <Upload size={24} />
          </div>
          <span className="nav-label">Import</span>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>

        {/* Button Export */}
        <button
          onClick={() => setShowExportModal(true)}
          className="nav-tab"
          title="Exporter les données"
        >
          <div className="nav-icon">
            <Download size={24} />
          </div>
          <span className="nav-label">Export</span>
        </button>
      </nav>

      {/* Modal d'export */}
      {showExportModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 80
          }}
          onClick={() => setShowExportModal(false)}
        >
          <div
            style={{
              background: '#1a1a1a',
              border: '1px solid #404040',
              borderRadius: '12px',
              padding: '2rem',
              width: '90%',
              maxWidth: '400px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.8)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                margin: '0 0 1.5rem 0',
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#ffffff'
              }}
            >
              Exporter les données
            </h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  value="json"
                  checked={exportFormat === 'json'}
                  onChange={(e) => setExportFormat(e.target.value)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ color: '#ffffff' }}>
                  JSON (fichier de sauvegarde)
                </span>
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  value="qr"
                  checked={exportFormat === 'qr'}
                  onChange={(e) => setExportFormat(e.target.value)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ color: '#ffffff' }}>
                  QR Code (pour partager)
                </span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={handleExport}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                Exporter
              </button>
              <button
                onClick={() => setShowExportModal(false)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BottomNavigation;