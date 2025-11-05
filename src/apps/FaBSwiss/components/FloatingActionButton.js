import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { TournamentService } from '../services/database';
import { createTournament } from '../models/types';

const FloatingActionButton = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [newTournamentName, setNewTournamentName] = useState('');
  const [hasPlayoffs, setHasPlayoffs] = useState(true);
  const [playoffSize, setPlayoffSize] = useState(8);
  const [numberOfRounds, setNumberOfRounds] = useState(3);
  const [error, setError] = useState(null);

  const handleCreateTournament = async (e) => {
    e.preventDefault();
    if (!newTournamentName.trim()) return;

    try {
      const tournament = createTournament(newTournamentName);
      tournament.hasPlayoffs = hasPlayoffs;
      tournament.playoffSize = hasPlayoffs ? playoffSize : 0;
      tournament.numberOfRounds = numberOfRounds;
      
      console.log('🏆 Création du tournoi:', tournament);

      // Sauvegarder dans Dexie et récupérer le tournoi créé avec l'ID correct
      const createdTournament = await TournamentService.createTournament(tournament);
      
      console.log('✅ Tournoi créé avec l\'ID:', createdTournament.id);

      // Réinitialiser le formulaire
      setNewTournamentName('');
      setHasPlayoffs(true);
      setPlayoffSize(8);
      setNumberOfRounds(3);
      setError(null);
      setShowModal(false);
      
      // Rediriger vers le nouveau tournoi
      console.log('🔗 Navigation vers:/tournament/' + createdTournament.id);
      navigate(`/tournament/${createdTournament.id}`);
    } catch (err) {
      console.error('❌ Erreur lors de la création du tournoi:', err);
      setError('Erreur lors de la création du tournoi: ' + err.message);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setNewTournamentName('');
    setHasPlayoffs(true);
    setPlayoffSize(8);
    setNumberOfRounds(3);
    setError(null);
  };

  return (
    <>
      {/* Overlay pour le modal */}
      {showModal && (
        <div
          className="fab-overlay"
          onClick={handleCloseModal}
        />
      )}

      {/* FAB Button */}
      <div className="fab-container">
        <button
          className="fab-main"
          onClick={() => setShowModal(true)}
          title="Créer un nouveau tournoi"
          aria-label="Créer un tournoi"
        >
          <Plus size={28} />
        </button>
      </div>

      {/* Modal de création */}
      {showModal && (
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
          onClick={handleCloseModal}
        >
          <div
            className="card"
            style={{
              width: '90%',
              maxWidth: '500px',
              zIndex: 90
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-header">
              <h3 className="card-title">Créer un nouveau tournoi</h3>
            </div>

            <form onSubmit={handleCreateTournament} style={{ padding: '1rem' }}>
              {error && (
                <div style={{
                  padding: '1rem',
                  marginBottom: '1rem',
                  backgroundColor: '#7f1d1d',
                  borderRadius: '8px',
                  color: '#fca5a5',
                  fontSize: '0.875rem'
                }}>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="tournamentName">Nom du tournoi</label>
                <input
                  type="text"
                  id="tournamentName"
                  className="form-control"
                  value={newTournamentName}
                  onChange={(e) => setNewTournamentName(e.target.value)}
                  placeholder="Ex: Tournoi FAB Local - Décembre 2024"
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="numberOfRounds">Nombre de rounds suisses prévus</label>
                <select
                  id="numberOfRounds"
                  className="form-control"
                  value={numberOfRounds}
                  onChange={(e) => setNumberOfRounds(parseInt(e.target.value))}
                >
                  <option value={2}>2 rounds</option>
                  <option value={3}>3 rounds</option>
                  <option value={4}>4 rounds</option>
                  <option value={5}>5 rounds</option>
                  <option value={6}>6 rounds</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={hasPlayoffs}
                    onChange={(e) => setHasPlayoffs(e.target.checked)}
                    style={{ marginRight: '0.5rem' }}
                  />
                  Inclure des playoffs (Top Cut)
                </label>
              </div>

              {hasPlayoffs && (
                <div className="form-group">
                  <label htmlFor="playoffSize">Taille du Top Cut</label>
                  <select
                    id="playoffSize"
                    className="form-control"
                    value={playoffSize}
                    onChange={(e) => setPlayoffSize(parseInt(e.target.value))}
                  >
                    <option value={4}>Top 4</option>
                    <option value={8}>Top 8</option>
                    <option value={16}>Top 16</option>
                  </select>
                </div>
              )}              <div className="flex gap-2">
                <button type="submit" className="btn btn-success" style={{ flex: 1 }}>
                  Créer
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                  style={{ flex: 1 }}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingActionButton;
