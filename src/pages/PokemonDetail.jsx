import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loading from '../components/Loading';
import { getPokemonDetails, getPokemonImageUrl, getTypeColor } from '../services/pokemonApi';
import './PokemonDetail.css';

const PokemonDetail = () => {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPokemonDetails();
  }, [name]);

  const fetchPokemonDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getPokemonDetails(name);
      setPokemon(data);
    } catch (err) {
      setError('Pokemon detayları yüklenirken bir hata oluştu.');
      console.error('Pokemon detay hatası:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error || !pokemon) {
    return (
      <div className="error-container">
        <h2>Hata!</h2>
        <p>{error || 'Pokemon bulunamadı.'}</p>
        <Link to="/" className="back-button">
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="pokemon-detail-container">
      <div className="detail-header">
        <Link to="/" className="back-link">
          ← Ana Sayfaya Dön
        </Link>
      </div>

      <div className="pokemon-detail-card">
        <div className="pokemon-images">
          <div className="main-image">
            <img 
              src={getPokemonImageUrl(pokemon.id)} 
              alt={pokemon.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x400?text=Pokemon';
              }}
            />
          </div>
        </div>

        <div className="pokemon-info">
          <div className="pokemon-header">
            <h1>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h1>
            <span className="pokemon-number">#{pokemon.id.toString().padStart(3, '0')}</span>
          </div>

          <div className="pokemon-types">
            {pokemon.types.map((type, index) => (
              <span 
                key={index} 
                className="type-badge"
                style={{ backgroundColor: getTypeColor(type.type.name) }}
              >
                {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
              </span>
            ))}
          </div>

          <div className="pokemon-stats">
            <h3>Fiziksel Özellikler</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Boy:</span>
                <span className="stat-value">{pokemon.height / 10}m</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Kilo:</span>
                <span className="stat-value">{pokemon.weight / 10}kg</span>
              </div>
            </div>
          </div>

          <div className="pokemon-abilities">
            <h3>Yetenekler</h3>
            <div className="abilities-list">
              {pokemon.abilities.map((ability, index) => (
                <span key={index} className="ability-badge">
                  {ability.ability.name.replace('-', ' ').split(' ').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                  {ability.is_hidden && <span className="hidden-badge">(Gizli)</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="pokemon-stats-detailed">
            <h3>İstatistikler</h3>
            <div className="stats-bars">
              {pokemon.stats.map((stat, index) => (
                <div key={index} className="stat-bar">
                  <div className="stat-info">
                    <span className="stat-name">
                      {stat.stat.name === 'hp' ? 'HP' : 
                       stat.stat.name === 'attack' ? 'Saldırı' :
                       stat.stat.name === 'defense' ? 'Savunma' :
                       stat.stat.name === 'special-attack' ? 'Özel Saldırı' :
                       stat.stat.name === 'special-defense' ? 'Özel Savunma' :
                       stat.stat.name === 'speed' ? 'Hız' : stat.stat.name}
                    </span>
                    <span className="stat-value">{stat.base_stat}</span>
                  </div>
                  <div className="stat-progress">
                    <div 
                      className="stat-fill" 
                      style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
