import React, { useState, useEffect, useCallback } from 'react';
import PokemonCard from '../components/PokemonCard';
import Loading from '../components/Loading';
import { getPokemonList } from '../services/pokemonApi';
import './PokemonList.css';

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const limit = 27;

  const fetchPokemons = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const offset = currentPage * limit;
      const data = await getPokemonList(offset, limit);
      
      setPokemons(data.results);
      setTotalPages(Math.ceil(data.count / limit));
    } catch (err) {
      setError('Pokemon listesi yüklenirken bir hata oluştu.');
      console.error('Pokemon listesi hatası:', err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, limit]);

  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Hata!</h2>
        <p>{error}</p>
        <button onClick={fetchPokemons} className="retry-button">
          Tekrar Dene
        </button>
      </div>
    );
  }

  return (
    <div className="pokemon-list-container">
      <div className="list-header">
        <h1>Pokemon Listesi</h1>
        <p>Toplam {totalPages * limit} Pokemon'dan {(currentPage * limit) + 1}-{Math.min((currentPage + 1) * limit, totalPages * limit)} arası gösteriliyor</p>
      </div>

      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))}
      </div>

      <div className="pagination">
        <button 
          onClick={handlePreviousPage} 
          disabled={currentPage === 0}
          className="pagination-button"
        >
          ← Önceki
        </button>
        
        <span className="page-info">
          Sayfa {currentPage + 1} / {totalPages}
        </span>
        
        <button 
          onClick={handleNextPage} 
          disabled={currentPage === totalPages - 1}
          className="pagination-button"
        >
          Sonraki →
        </button>
      </div>
    </div>
  );
};

export default PokemonList;
