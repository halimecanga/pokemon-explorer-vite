import React from 'react';
import { Link } from 'react-router-dom';
import { getPokemonImageUrl, getTypeColor } from '../services/pokemonApi';
import './PokemonCard.css';

const PokemonCard = ({ pokemon }) => {
  const pokemonId = pokemon.url.split('/').slice(-2)[0];
  
  return (
    <Link to={`/pokemon/${pokemon.name}`} className="pokemon-card">
      <div className="card-image">
        <img 
          src={getPokemonImageUrl(pokemonId)} 
          alt={pokemon.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x200?text=Pokemon';
          }}
        />
      </div>
      
      <div className="card-content">
        <h3 className="pokemon-name">
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </h3>
        
        <div className="pokemon-number">
          #{pokemonId.padStart(3, '0')}
        </div>
      </div>
      
      <div className="card-overlay">
        <span>Detayları Gör</span>
      </div>
    </Link>
  );
};

export default PokemonCard;
