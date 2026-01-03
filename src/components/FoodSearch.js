import React, { useState } from 'react';
import { searchAllFoods } from '../utils/foodApi';

function FoodSearch({ onSelectFood }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (searchQuery.trim().length < 2) {
      alert('Please enter at least 2 characters to search');
      return;
    }
    
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const results = await searchAllFoods(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      alert('Error searching for foods. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectFood = (food) => {
    onSelectFood(food);
    // Clear search after selection
    setSearchQuery('');
    setSearchResults([]);
    setHasSearched(false);
  };

  return (
    <div className="food-search">
      <h3>Search Foods</h3>
      
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for foods (e.g., adobo, chicken, rice)..."
          className="search-input"
        />
        <button type="submit" className="btn-search" disabled={isSearching}>
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </form>

      {isSearching && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Searching for foods...</p>
        </div>
      )}

      {!isSearching && hasSearched && searchResults.length === 0 && (
        <div className="no-results">
          <p>No foods found for "{searchQuery}"</p>
          <p>Try a different search term or add a custom food below.</p>
        </div>
      )}

      {searchResults.length > 0 && (
        <div className="search-results">
          <p className="results-count">
            Found {searchResults.length} results
          </p>
          
          <div className="results-list">
            {searchResults.map((food, index) => (
              <div key={`${food.id}-${index}`} className="food-item">
                <div className="food-info">
                  <div className="food-header">
                    <h4>{food.name}</h4>
                    {food.brand && <span className="food-brand">{food.brand}</span>}
                  </div>
                  
                  <div className="food-nutrients">
                    <span className="nutrient">
                      <strong>{Math.round(food.calories)}</strong> cal
                    </span>
                    <span className="nutrient-divider">•</span>
                    <span className="nutrient">
                      P: {Math.round(food.protein)}g
                    </span>
                    <span className="nutrient-divider">•</span>
                    <span className="nutrient">
                      C: {Math.round(food.carbs)}g
                    </span>
                    <span className="nutrient-divider">•</span>
                    <span className="nutrient">
                      F: {Math.round(food.fat)}g
                    </span>
                  </div>
                  
                  <div className="food-meta">
                    <span className="serving-size">
                      Per {food.servingSize} {food.servingUnit}
                    </span>
                    <span className="food-source">{food.source}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleSelectFood(food)}
                  className="btn-add-food"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="search-tips">
        <p><strong>💡 Search Tips:</strong></p>
        <ul>
          <li>Try searching for Filipino dishes: adobo, sinigang, pancit, lumpia</li>
          <li>Search for ingredients: chicken, rice, vegetables</li>
          <li>Brand names work too: Lucky Me, Purefoods, Del Monte</li>
        </ul>
      </div>
    </div>
  );
}

export default FoodSearch;