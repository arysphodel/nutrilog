import React, { useState, useEffect } from 'react';
import { getUserProfile } from '../utils/storage';
import { getFoodLogByDate } from '../utils/storage';

function Dashboard() {
  const [userProfile, setUserProfile] = useState(null);
  const [todayLog, setTodayLog] = useState(null);
  const [waterIntake, setWaterIntake] = useState(0);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadData();
    // Load water intake from localStorage
    const savedWater = localStorage.getItem(`water_${today}`);
    if (savedWater) {
      setWaterIntake(parseInt(savedWater));
    }
  }, [today]);

  const loadData = () => {
    const profile = getUserProfile();
    const log = getFoodLogByDate(today);
    setUserProfile(profile);
    setTodayLog(log);
  };

  const calculateDailyTotals = () => {
    if (!todayLog) return { calories: 0, protein: 0, carbs: 0, fat: 0 };

    const allMeals = [
      ...todayLog.breakfast,
      ...todayLog.lunch,
      ...todayLog.dinner,
      ...todayLog.snacks
    ];

    return allMeals.reduce((totals, food) => ({
      calories: totals.calories + (food.calories || 0),
      protein: totals.protein + (food.protein || 0),
      carbs: totals.carbs + (food.carbs || 0),
      fat: totals.fat + (food.fat || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };

  const handleWaterChange = (amount) => {
    const newAmount = Math.max(0, waterIntake + amount);
    setWaterIntake(newAmount);
    localStorage.setItem(`water_${today}`, newAmount.toString());
  };

  const totals = calculateDailyTotals();
  const calorieGoal = userProfile?.dailyCalories || 2000;
  const remaining = calorieGoal - totals.calories;
  const percentConsumed = Math.min((totals.calories / calorieGoal) * 100, 100);
  const waterGoal = 8; // 8 glasses of water

  // Get current time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Calculate calories per meal
  const getMealCalories = (mealType) => {
    if (!todayLog) return 0;
    return todayLog[mealType].reduce((sum, food) => sum + (food.calories || 0), 0);
  };

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h2>{getGreeting()}! 👋</h2>
        <p className="date-display">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="stats-grid">
        {/* Calorie Progress Card */}
        <div className="stat-card large-card calorie-card">
          <h3>Today's Calories</h3>
          
          <div className="circular-progress">
            <svg width="200" height="200" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="20"
              />
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke={remaining >= 0 ? '#4CAF50' : '#f44336'}
                strokeWidth="20"
                strokeDasharray={`${(percentConsumed / 100) * 502.4} 502.4`}
                strokeLinecap="round"
                transform="rotate(-90 100 100)"
                className="progress-circle"
              />
              <text
                x="100"
                y="90"
                textAnchor="middle"
                fontSize="32"
                fontWeight="bold"
                fill="#333"
              >
                {Math.round(totals.calories)}
              </text>
              <text
                x="100"
                y="115"
                textAnchor="middle"
                fontSize="14"
                fill="#666"
              >
                of {calorieGoal}
              </text>
            </svg>
          </div>

          <div className="calorie-details">
            <div className="detail-item">
              <span className="detail-label">Consumed</span>
              <span className="detail-value">{Math.round(totals.calories)} cal</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Remaining</span>
              <span className={`detail-value ${remaining >= 0 ? 'positive' : 'negative'}`}>
                {Math.round(remaining)} cal
              </span>
            </div>
          </div>
        </div>

        {/* Macros Card */}
        <div className="stat-card macros-card">
          <h3>Macronutrients</h3>
          <div className="macro-bars">
            <div className="macro-bar-item">
              <div className="macro-bar-header">
                <span className="macro-name">Protein</span>
                <span className="macro-amount">{Math.round(totals.protein)}g</span>
              </div>
              <div className="macro-bar-bg">
                <div 
                  className="macro-bar-fill protein"
                  style={{ width: `${Math.min((totals.protein / 150) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="macro-bar-item">
              <div className="macro-bar-header">
                <span className="macro-name">Carbs</span>
                <span className="macro-amount">{Math.round(totals.carbs)}g</span>
              </div>
              <div className="macro-bar-bg">
                <div 
                  className="macro-bar-fill carbs"
                  style={{ width: `${Math.min((totals.carbs / 250) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="macro-bar-item">
              <div className="macro-bar-header">
                <span className="macro-name">Fat</span>
                <span className="macro-amount">{Math.round(totals.fat)}g</span>
              </div>
              <div className="macro-bar-bg">
                <div 
                  className="macro-bar-fill fat"
                  style={{ width: `${Math.min((totals.fat / 80) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

{/* Water Intake Card */}
        <div className="stat-card water-card">
          <h3>Water Intake 💧</h3>
          
          <div className="water-display-large">
            <div className="water-main-count">{waterIntake}</div>
            <div className="water-divider">/</div>
            <div className="water-goal-count">{waterGoal}</div>
          </div>
          
          <div className="water-unit">
            glasses
            {waterIntake > waterGoal && (
              <span className="water-extra"> (+{waterIntake - waterGoal} extra!)</span>
            )}
          </div>

          <div className="water-controls">
            <button 
              className="btn-water-control"
              onClick={() => handleWaterChange(-1)}
              disabled={waterIntake === 0}
            >
              -
            </button>
            <button 
              className="btn-water-control primary"
              onClick={() => handleWaterChange(1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Meals Summary Card */}
        <div className="stat-card meals-card">
          <h3>Meals Today</h3>
          <div className="meals-summary">
            <div className="meal-summary-item">
              <div className="meal-icon">🌅</div>
              <div className="meal-summary-info">
                <span className="meal-summary-name">Breakfast</span>
                <span className="meal-summary-cal">{Math.round(getMealCalories('breakfast'))} cal</span>
              </div>
            </div>

            <div className="meal-summary-item">
              <div className="meal-icon">☀️</div>
              <div className="meal-summary-info">
                <span className="meal-summary-name">Lunch</span>
                <span className="meal-summary-cal">{Math.round(getMealCalories('lunch'))} cal</span>
              </div>
            </div>

            <div className="meal-summary-item">
              <div className="meal-icon">🌙</div>
              <div className="meal-summary-info">
                <span className="meal-summary-name">Dinner</span>
                <span className="meal-summary-cal">{Math.round(getMealCalories('dinner'))} cal</span>
              </div>
            </div>

            <div className="meal-summary-item">
              <div className="meal-icon">🍿</div>
              <div className="meal-summary-info">
                <span className="meal-summary-name">Snacks</span>
                <span className="meal-summary-cal">{Math.round(getMealCalories('snacks'))} cal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="quick-stat-item">
          <div className="quick-stat-icon">🎯</div>
          <div className="quick-stat-info">
            <div className="quick-stat-label">Daily Goal</div>
            <div className="quick-stat-value">{calorieGoal} cal</div>
          </div>
        </div>

        <div className="quick-stat-item">
          <div className="quick-stat-icon">🍽️</div>
          <div className="quick-stat-info">
            <div className="quick-stat-label">Meals Logged</div>
            <div className="quick-stat-value">
              {todayLog ? 
                [todayLog.breakfast, todayLog.lunch, todayLog.dinner, todayLog.snacks]
                  .filter(meal => meal.length > 0).length 
                : 0} / 4
            </div>
          </div>
        </div>

        <div className="quick-stat-item">
          <div className="quick-stat-icon">📊</div>
          <div className="quick-stat-info">
            <div className="quick-stat-label">Progress</div>
            <div className="quick-stat-value">{Math.round(percentConsumed)}%</div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="tips-section">
        <h3>💡 Tips for Today</h3>
        <div className="tips-grid">
          {remaining > 500 && (
            <div className="tip-card">
              <p>You have <strong>{Math.round(remaining)} calories</strong> remaining. Consider adding a healthy snack!</p>
            </div>
          )}
          
          {remaining < 0 && (
            <div className="tip-card warning">
              <p>You're <strong>{Math.abs(Math.round(remaining))} calories</strong> over your goal. No worries! Get back on track tomorrow.</p>
            </div>
          )}

          {waterIntake < waterGoal && (
            <div className="tip-card">
              <p>Don't forget to drink water! You still need <strong>{waterGoal - waterIntake} more glasses</strong> today.</p>
            </div>
          )}

          {totals.protein < 50 && totals.calories > 500 && (
            <div className="tip-card">
              <p>Try to include more <strong>protein</strong> in your meals. Aim for at least 0.8g per kg of body weight.</p>
            </div>
          )}

          {getMealCalories('breakfast') === 0 && new Date().getHours() > 10 && (
            <div className="tip-card">
              <p>Don't skip breakfast! It helps kickstart your metabolism for the day.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;