import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import { searchPokemon, getPokemonImageUrl, getTypeColor } from '../services/pokemonApi';
import './PokemonSearch.css';

const PokemonSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setError('Lütfen bir Pokemon adı girin.');
      setPokemon(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setPokemon(null);
      
      const data = await searchPokemon(searchTerm.trim());
      setPokemon(data);
    } catch (err) {
      setError('Pokemon bulunamadı. Lütfen geçerli bir Pokemon adı girin.');
      setPokemon(null);
      console.error('Arama hatası:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <h1>Pokemon Ara</h1>
        <p>Pokemon adını yazarak arama yapabilirsiniz</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Pokemon adı girin (örn: pikachu, charizard)"
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Aranıyor...' : 'Ara'}
          </button>
        </div>
      </form>

      {loading && <Loading />}

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {pokemon && (
        <div className="search-result">
          <div className="result-card">
            <div className="result-image">
              <img 
                src={getPokemonImageUrl(pokemon.id)} 
                alt={pokemon.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=Pokemon';
                }}
              />
            </div>
            
            <div className="result-info">
              <div className="result-header">
                <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
                <span className="result-number">#{pokemon.id.toString().padStart(3, '0')}</span>
              </div>

              <div className="result-types">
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

              <div className="result-stats">
                <div className="stat-item">
                  <span className="stat-label">Boy:</span>
                  <span className="stat-value">{pokemon.height / 10}m</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Kilo:</span>
                  <span className="stat-value">{pokemon.weight / 10}kg</span>
                </div>
              </div>

              <Link to={`/pokemon/${pokemon.name}`} className="detail-link">
                Detayları Gör
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="search-tips">
        <h3>Arama İpuçları:</h3>
        <ul>
          <li>Pokemon adlarını küçük harflerle yazın</li>
          <li>Örnek: pikachu, charizard, bulbasaur</li>
          <li>Pokemon ID numarası ile de arama yapabilirsiniz</li>
        </ul>
      </div>
    </div>
  );
};

export default PokemonSearch;
