import React, { useState, useEffect } from 'react';
import { getFoodLogByDate, saveFoodLog } from '../utils/storage';
import { getUserProfile } from '../utils/storage';

function FoodLog({ date, onFoodAdded, onFoodDeleted }) {
  const [foodLog, setFoodLog] = useState({
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  });

  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    loadFoodLog();
    loadUserProfile();
  }, [date]);

  const loadFoodLog = () => {
    const log = getFoodLogByDate(date);
    setFoodLog(log);
  };

  const loadUserProfile = () => {
    const profile = getUserProfile();
    setUserProfile(profile);
  };

  const calculateMealTotals = (meal) => {
    return meal.reduce((totals, food) => ({
      calories: totals.calories + (food.calories || 0),
      protein: totals.protein + (food.protein || 0),
      carbs: totals.carbs + (food.carbs || 0),
      fat: totals.fat + (food.fat || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };

  const calculateDailyTotals = () => {
    const allMeals = [
      ...foodLog.breakfast,
      ...foodLog.lunch,
      ...foodLog.dinner,
      ...foodLog.snacks
    ];

    return allMeals.reduce((totals, food) => ({
      calories: totals.calories + (food.calories || 0),
      protein: totals.protein + (food.protein || 0),
      carbs: totals.carbs + (food.carbs || 0),
      fat: totals.fat + (food.fat || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };

  const deleteFood = (mealType, index) => {
    if (window.confirm('Are you sure you want to delete this food?')) {
      const newFoodLog = { ...foodLog };
      newFoodLog[mealType].splice(index, 1);
      setFoodLog(newFoodLog);
      saveFoodLog(date, newFoodLog);
      
      if (onFoodDeleted) {
        onFoodDeleted();
      }
    }
  };

  const dailyTotals = calculateDailyTotals();
  const calorieGoal = userProfile?.dailyCalories || 2000;
  const remaining = calorieGoal - dailyTotals.calories;

  const renderMeal = (mealType, mealName) => {
    const meal = foodLog[mealType];
    const totals = calculateMealTotals(meal);

    return (
      <div className="meal-section" key={mealType}>
        <div className="meal-header">
          <h3>{mealName}</h3>
          <span className="meal-calories">{Math.round(totals.calories)} cal</span>
        </div>

        {meal.length === 0 ? (
          <p className="no-foods">No foods logged yet</p>
        ) : (
          <div className="food-entries">
            {meal.map((food, index) => (
              <div key={index} className="food-entry">
                <div className="food-entry-info">
                  <div className="food-entry-name">
                    <strong>{food.name}</strong>
                    {food.brand && <span className="entry-brand">({food.brand})</span>}
                  </div>
                  <div className="food-entry-details">
                    <span>{food.servings} × {food.servingSize} {food.servingUnit}</span>
                  </div>
                  <div className="food-entry-nutrients">
                    <span>{Math.round(food.calories)} cal</span>
                    <span>P: {Math.round(food.protein)}g</span>
                    <span>C: {Math.round(food.carbs)}g</span>
                    <span>F: {Math.round(food.fat)}g</span>
                  </div>
                </div>
                <button 
                  className="btn-delete"
                  onClick={() => deleteFood(mealType, index)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}

        {meal.length > 0 && (
          <div className="meal-totals">
            <span>Meal Total:</span>
            <span className="totals-values">
              {Math.round(totals.calories)} cal • 
              P: {Math.round(totals.protein)}g • 
              C: {Math.round(totals.carbs)}g • 
              F: {Math.round(totals.fat)}g
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="food-log">
      <div className="daily-summary">
        <div className="summary-card">
          <div className="summary-label">Goal</div>
          <div className="summary-value">{calorieGoal}</div>
          <div className="summary-unit">calories</div>
        </div>
        
        <div className="summary-card">
          <div className="summary-label">Consumed</div>
          <div className="summary-value consumed">{Math.round(dailyTotals.calories)}</div>
          <div className="summary-unit">calories</div>
        </div>
        
        <div className="summary-card">
          <div className="summary-label">Remaining</div>
          <div className={`summary-value ${remaining >= 0 ? 'positive' : 'negative'}`}>
            {Math.round(remaining)}
          </div>
          <div className="summary-unit">calories</div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div 
          className="progress-bar"
          style={{ 
            width: `${Math.min((dailyTotals.calories / calorieGoal) * 100, 100)}%`,
            backgroundColor: remaining >= 0 ? '#4CAF50' : '#f44336'
          }}
        ></div>
      </div>

      <div className="macros-summary">
        <div className="macro-item">
          <span className="macro-label">Protein</span>
          <span className="macro-value">{Math.round(dailyTotals.protein)}g</span>
        </div>
        <div className="macro-item">
          <span className="macro-label">Carbs</span>
          <span className="macro-value">{Math.round(dailyTotals.carbs)}g</span>
        </div>
        <div className="macro-item">
          <span className="macro-label">Fat</span>
          <span className="macro-value">{Math.round(dailyTotals.fat)}g</span>
        </div>
      </div>

      <div className="meals-container">
        {renderMeal('breakfast', 'Breakfast')}
        {renderMeal('lunch', 'Lunch')}
        {renderMeal('dinner', 'Dinner')}
        {renderMeal('snacks', 'Snacks')}
      </div>
    </div>
  );
}

export default FoodLog;