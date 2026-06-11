const BASE_URL = 'https://pokeapi.co/api/v2';

// Pokemon listesini getir (sayfalama ile)
export const getPokemonList = async (offset, limit) => {
    try {
        const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Pokemon listesi alınırken hata:', error);
        throw error;
    }
};

// Tek bir pokemon'un detaylarını getir
export const getPokemonDetails = async (nameOrId) => {
    try {
        const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Pokemon detayları alınırken hata:', error);
        throw error;
    }
};

// Pokemon arama (isim ile)
export const searchPokemon = async (name) => {
    try {
        const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Pokemon arama hatası:', error);
        throw error;
    }
};

// Pokemon resim URL'ini oluştur
export const getPokemonImageUrl = (id) => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

// Pokemon tip rengini döndür
export const getTypeColor = (type) => {
    const typeColors = {
        normal: '#A8A878',
        fire: '#F08030',
        water: '#6890F0',
        electric: '#F8D030',
        grass: '#78C850',
        ice: '#98D8D8',
        fighting: '#C03028',
        poison: '#A040A0',
        ground: '#E0C068',
        flying: '#A890F0',
        psychic: '#F85888',
        bug: '#A8B820',
        rock: '#B8A038',
        ghost: '#705898',
        dragon: '#7038F8',
        dark: '#705848',
        steel: '#B8B8D0',
        fairy: '#EE99AC'
    };
    return typeColors[type] || '#777';
};
