console.log("Pokedex Javascript loaded!");

// API Base URL
const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

// DOM Elements
const searchInput = document.getElementById('pokemon-search');
const searchButton = document.getElementById('search-button');
const pokemonDisplay = document.getElementById('pokemon-display');

// Function to fetch Pokemon data from the API
async function fetchPokemon(pokemonName) {
    try {
        console.log(`Searching for: ${pokemonName}`);
        
        // Make the API request
        const response = await fetch(`${POKEAPI_BASE_URL}${pokemonName.toLowerCase()}`);
        
        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`Pokemon "${pokemonName}" not found!`);
        }
        
        // Convert response to JSON
        const pokemonData = await response.json();
        console.log('Pokemon data received:', pokemonData);
        
        return pokemonData;
    } catch (error) {
        console.error('Error fetching Pokemon:', error);
        throw error; // Re-throw error so we can handle it in the calling function
    }
}

// Function to display Pokemon data on the page
function displayPokemon(pokemon) {
    // Create HTML for the Pokemon Card
    const pokemonHTML = `
        <div class="pokemon-card">
            <h2>${pokemon.name}</h2>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
            <p><strong>Pokedex #:</strong> ${pokemon.id}</p>
            <p><strong>Height:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Weight:</strong> ${pokemon.weight / 10} kg</p>
            <p><strong>Type(s):</strong> ${pokemon.types.map(type => type.type.name).join(', ')}</p>
            <p><strong>Base Experience:</strong> ${pokemon.base_experience}</p>
        </div>
    `;
    
    // Put the HTML into the display area
    pokemonDisplay.innerHTML = pokemonHTML;
}

// Function to show loading message 
function showLoading(pokemonName) {
    pokemonDisplay.innerHTML = `
        <div class="loading-message">
            <p>🔍 Searching for ${pokemonName}...</p>
        </div>
    `;
}

// Function to show error message
function showError(message) {
    pokemonDisplay.innerHTML = `
        <div class="error-message">
            <p>❌ ${message}</p>
            <p>Please check the spelling and try again!</p>
            <small>Try: pikachu, charizard, bulbasaur, squirtle</small>
        </div>
    `;
}

// Main search function that brings everything together
async function searchPokemon() {
    // Get the Pokemon name from the input field
    const pokemonName = searchInput.value.trim().toLowerCase();
    
    // Check if user entered something
    if (!pokemonName) {
        alert('Please enter a Pokemon name!');
        return;
    }
    
    // Show loading message
    showLoading(pokemonName);
    
    try {
        // Fetch the pokemon data
        const pokemon = await fetchPokemon(pokemonName);
        
        // Display the Pokemon
        displayPokemon(pokemon);
        
        // Clear the search input
        searchInput.value = '';
        
    } catch (error) {
        // Show error message if something went wrong
        showError(error.message);
    }
}

// Event Listeners - Set up when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up event listeners...');
    
    // Search button click
    searchButton.addEventListener('click', searchPokemon);
    
    // Enter key in search input
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchPokemon();
        }
    });
    
    console.log('Event listeners set up successfully!');
});