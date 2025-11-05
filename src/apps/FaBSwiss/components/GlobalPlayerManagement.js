import React, { useState, useEffect } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { PlayerService } from '../services/database';

const GlobalPlayerManagement = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    loadPlayers();
  }, []);

  const loadPlayers = async () => {
    try {
      setLoading(true);
      const playersData = await PlayerService.getAllPlayers();
      setPlayers(playersData);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des joueurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    try {
      await PlayerService.createPlayer({ name: playerName.trim() });
      setPlayerName('');
      await loadPlayers();
    } catch (err) {
      setError('Erreur lors de l\'ajout du joueur');
      console.error(err);
    }
  };

  const handleEdit = (player) => {
    setEditingPlayer(player.id);
    setEditName(player.name);
  };

  const handleSaveEdit = async (playerId) => {
    if (!editName.trim()) return;
    try {
      await PlayerService.updatePlayer(playerId, { name: editName.trim() });
      setEditingPlayer(null);
      setEditName('');
      await loadPlayers();
    } catch (err) {
      setError('Erreur lors de la modification');
      console.error(err);
    }
  };

  const handleDelete = async (playerId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce joueur ?')) return;
    
    try {
      await PlayerService.deletePlayer(playerId);
      await loadPlayers();
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Chargement des joueurs...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h2 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem', fontWeight: '600' }}>
        Joueurs
      </h2>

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

      {/* Form d'ajout */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <form onSubmit={handleAddPlayer}>
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            padding: '1rem',
            alignItems: 'flex-end'
          }}>
            <div style={{ flex: 1 }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                marginBottom: '0.5rem',
                color: '#ffffff'
              }}>
                Nom du joueur
              </label>
              <input
                type="text"
                className="form-control"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Entrez le nom d'un joueur"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Valider
            </button>
          </div>
        </form>
      </div>

      {/* Liste des joueurs */}
      <div className="card">
        {players.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#a3a3a3' }}>
            <p>Aucun joueur enregistré. Ajoutez votre premier joueur ci-dessus.</p>
          </div>
        ) : (
          <div style={{ padding: '1rem' }}>
            {players.map(player => (
              <div
                key={player.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem',
                  borderBottom: '1px solid #404040',
                  gap: '1rem'
                }}
              >
                {editingPlayer === player.id ? (
                  <input
                    type="text"
                    className="form-control"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                    style={{ flex: 1 }}
                  />
                ) : (
                  <span style={{ flex: 1, color: '#ffffff' }}>
                    {player.name}
                  </span>
                )}
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {editingPlayer === player.id ? (
                    <>
                      <button
                        onClick={() => handleSaveEdit(player.id)}
                        className="btn btn-success"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                      >
                        Valider
                      </button>
                      <button
                        onClick={() => {
                          setEditingPlayer(null);
                          setEditName('');
                        }}
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                      >
                        Annuler
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(player)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0.5rem',
                          color: '#B91C1C',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title="Modifier"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(player.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0.5rem',
                          color: '#ef4444',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalPlayerManagement;