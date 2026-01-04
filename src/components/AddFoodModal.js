import React, { useState } from 'react';

function AddFoodModal({ food, onClose, onAdd }) {
  const [servings, setServings] = useState(1);
  const [mealType, setMealType] = useState('breakfast');

  const calculateNutrients = (multiplier) => {
    return {
      calories: Math.round(food.calories * multiplier),
      protein: Math.round(food.protein * multiplier * 10) / 10,
      carbs: Math.round(food.carbs * multiplier * 10) / 10,
      fat: Math.round(food.fat * multiplier * 10) / 10
    };
  };

  const nutrients = calculateNutrients(servings);

  const handleAdd = () => {
    const foodEntry = {
      ...food,
      servings: parseFloat(servings),
      mealType,
      calories: nutrients.calories,
      protein: nutrients.protein,
      carbs: nutrients.carbs,
      fat: nutrients.fat,
      timestamp: new Date().toISOString()
    };
    
    onAdd(foodEntry);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Food</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="food-summary">
            <h4>{food.name}</h4>
            {food.brand && <p className="brand-name">{food.brand}</p>}
            <p className="serving-info">
              Per {food.servingSize} {food.servingUnit}
            </p>
          </div>

          <div className="form-group">
            <label>Meal Type</label>
            <select 
              value={mealType} 
              onChange={(e) => setMealType(e.target.value)}
              className="modal-select"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snacks">Snacks</option>
            </select>
          </div>

          <div className="form-group">
            <label>Number of Servings</label>
            <input
              type="number"
              value={servings}
              onChange={(e) => setServings(Math.max(0.1, e.target.value))}
              min="0.1"
              step="0.5"
              className="modal-input"
            />
          </div>

          <div className="nutrition-preview">
            <h4>Nutritional Information</h4>
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span className="nutrition-label">Calories</span>
                <span className="nutrition-value">{nutrients.calories}</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Protein</span>
                <span className="nutrition-value">{nutrients.protein}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Carbs</span>
                <span className="nutrition-value">{nutrients.carbs}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Fat</span>
                <span className="nutrition-value">{nutrients.fat}g</span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleAdd}>
            Add to {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddFoodModal;