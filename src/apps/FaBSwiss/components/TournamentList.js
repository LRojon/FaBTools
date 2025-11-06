import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TournamentService } from '../services/database';
import { createTournament, TOURNAMENT_STATUS } from '../models/types';

const TournamentList = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTournamentName, setNewTournamentName] = useState('');
  const [hasPlayoffs, setHasPlayoffs] = useState(true);
  const [playoffSize, setPlayoffSize] = useState(8);

  useEffect(() => {
    loadTournaments();
  }, []);

  const loadTournaments = async () => {
    try {
      setLoading(true);
      const tournamentList = await TournamentService.getAllTournaments();
      setTournaments(tournamentList);
    } catch (err) {
      setError('Erreur lors du chargement des tournois: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTournament = async (e) => {
    e.preventDefault();
    if (!newTournamentName.trim()) return;

    try {
      const tournament = createTournament(newTournamentName);
      tournament.hasPlayoffs = hasPlayoffs;
      tournament.playoffSize = hasPlayoffs ? playoffSize : 0;
      await TournamentService.createTournament(tournament);
      setNewTournamentName('');
      setHasPlayoffs(true);
      setPlayoffSize(8);
      setShowCreateForm(false);
      await loadTournaments();
    } catch (err) {
      setError('Erreur lors de la création du tournoi: ' + err.message);
    }
  };

  const handleDeleteTournament = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce tournoi ? Cette action est irréversible.')) {
      return;
    }

    try {
      await TournamentService.deleteTournament(id);
      await loadTournaments();
    } catch (err) {
      setError('Erreur lors de la suppression: ' + err.message);
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case TOURNAMENT_STATUS.SETUP:
        return 'Configuration';
      case TOURNAMENT_STATUS.SWISS_ROUNDS:
        return 'Rounds Suisses';
      case TOURNAMENT_STATUS.TOP_CUT:
        return 'Top Cut';
      case TOURNAMENT_STATUS.FINISHED:
        return 'Terminé';
      default:
        return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case TOURNAMENT_STATUS.SETUP:
        return 'setup';
      case TOURNAMENT_STATUS.SWISS_ROUNDS:
        return 'swiss';
      case TOURNAMENT_STATUS.TOP_CUT:
        return 'topcut';
      case TOURNAMENT_STATUS.FINISHED:
        return 'finished';
      default:
        return 'setup';
    }
  };

  if (loading) {
    return <div className="loading">Chargement des tournois...</div>;
  }

  return (
    <div>
      <div className="flex-between mb-3">
        <h2>Tournois</h2>
      </div>

      {error && (
        <div className="error">
          {error}
          <button 
            className="btn btn-small" 
            onClick={() => setError(null)}
            style={{ marginLeft: '1rem' }}
          >
            ✕
          </button>
        </div>
      )}

      {showCreateForm && (
        <div className="card mb-3">
          <div className="card-header">
            <h3 className="card-title">Créer un nouveau tournoi</h3>
          </div>
          <form onSubmit={handleCreateTournament} style={{ padding: '1rem' }}>
            <div className="form-group">
              <label htmlFor="tournamentName">Nom du tournoi</label>
              <input
                type="text"
                id="tournamentName"
                className="form-control"
                value={newTournamentName}
                onChange={(e) => setNewTournamentName(e.target.value)}
                placeholder="Ex: Tournoi FAB Local - Décembre 2024"
                required
              />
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
            )}

            <div className="flex gap-2">
              <button type="submit" className="btn btn-success">
                Créer
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setShowCreateForm(false);
                  setNewTournamentName('');
                  setHasPlayoffs(true);
                  setPlayoffSize(8);
                }}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {tournaments.length === 0 ? (
        <div className="card text-center">
          <p>Aucun tournoi trouvé.</p>
          <p>Créez votre premier tournoi pour commencer !</p>
        </div>
      ) : (
        <div className="grid-1">
          {tournaments.map(tournament => (
            <Link 
              key={tournament.id}
              to={`/tournament/${tournament.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="tournament-card">
                <h3 className="tournament-card-title">{tournament.name}</h3>
                
                <div className="tournament-card-meta">
                  <span>👥 {tournament.players?.length || 0} joueurs</span>
                  <span>
                    <span className={`tournament-card-status ${getStatusClass(tournament.status)}`}>
                      {getStatusText(tournament.status)}
                    </span>
                  </span>
                </div>

                <div className="tournament-card-actions">
                  <button
                    className="btn-archive"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      /* Archiver */
                    }}
                    title="Archiver le tournoi"
                    style={{
                      backgroundColor: 'transparent',
                      color: '#F59E0B',
                      border: '1px solid #F59E0B'
                    }}
                  >
                    📦 Archiver
                  </button>
                  <button
                    className="btn-delete"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDeleteTournament(tournament.id);
                    }}
                    title="Supprimer le tournoi"
                    style={{
                      backgroundColor: 'transparent',
                      color: '#ef4444',
                      border: '1px solid #ef4444'
                    }}
                  >
                    🗑️ Supprimer
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default TournamentList;