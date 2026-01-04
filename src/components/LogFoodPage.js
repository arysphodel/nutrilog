import React, { useState } from 'react';
import FoodSearch from './FoodSearch';
import FoodLog from './FoodLog';
import AddFoodModal from './AddFoodModal';
import { saveFoodLog, getFoodLogByDate } from '../utils/storage';

function LogFoodPage() {
  const [selectedFood, setSelectedFood] = useState(null);
  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSelectFood = (food) => {
    setSelectedFood(food);
  };

  const handleAddFood = (foodEntry) => {
    const foodLog = getFoodLogByDate(currentDate);
    
    // Add food to the appropriate meal
    foodLog[foodEntry.mealType].push(foodEntry);
    
    // Save to localStorage
    saveFoodLog(currentDate, foodLog);
    
    // Refresh the food log display
    setRefreshKey(prev => prev + 1);
    
    // Close modal
    setSelectedFood(null);
  };

  const handleCloseModal = () => {
    setSelectedFood(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateString === today.toISOString().split('T')[0]) {
      return 'Today';
    } else if (dateString === yesterday.toISOString().split('T')[0]) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
  };

  const changeDate = (days) => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + days);
    setCurrentDate(date.toISOString().split('T')[0]);
  };

  return (
    <div className="log-food-page">
      <div className="page-header">
        <h2>Food Diary</h2>
        
        <div className="date-navigation">
          <button 
            className="btn-date-nav"
            onClick={() => changeDate(-1)}
          >
            ← Previous
          </button>
          
          <div className="current-date">
            {formatDate(currentDate)}
          </div>
          
          <button 
            className="btn-date-nav"
            onClick={() => changeDate(1)}
            disabled={currentDate >= new Date().toISOString().split('T')[0]}
          >
            Next →
          </button>
        </div>
      </div>

      <div className="log-content">
        <div className="log-section">
          <FoodLog 
            key={refreshKey} 
            date={currentDate}
            onFoodDeleted={() => setRefreshKey(prev => prev + 1)}
          />
        </div>

        <div className="search-section">
          <FoodSearch onSelectFood={handleSelectFood} />
        </div>
      </div>

      {selectedFood && (
        <AddFoodModal
          food={selectedFood}
          onClose={handleCloseModal}
          onAdd={handleAddFood}
        />
      )}
    </div>
  );
}

export default LogFoodPage;