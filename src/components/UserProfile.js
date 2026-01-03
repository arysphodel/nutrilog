import React, { useState, useEffect } from 'react';
import { calculateCalorieGoal, lbsToKg, feetAndInchesToCm } from '../utils/calorieCalculator';
import { saveUserProfile, getUserProfile } from '../utils/storage';

function UserProfile() {
  const [useMetric, setUseMetric] = useState(false);
  const [profileData, setProfileData] = useState({
    age: '',
    gender: 'male',
    weightLbs: '',
    weightKg: '',
    heightFeet: '',
    heightInches: '',
    heightCm: '',
    activityLevel: 'moderate',
    goal: 'lose1'  // Changed to recommended weight loss option
  });
  
  const [calorieGoal, setCalorieGoal] = useState(null);
  const [saved, setSaved] = useState(false);

  // Load existing profile on component mount
  useEffect(() => {
    const existingProfile = getUserProfile();
    if (existingProfile) {
      setProfileData(existingProfile);
      calculateAndSetGoal(existingProfile);
    }
  }, []);

  const calculateAndSetGoal = (data) => {
    if (data.age && (data.weightKg || data.weightLbs) && (data.heightCm || (data.heightFeet && data.heightInches))) {
      // Convert to metric if needed
      const weightKg = data.weightKg || lbsToKg(parseFloat(data.weightLbs));
      const heightCm = data.heightCm || feetAndInchesToCm(parseFloat(data.heightFeet), parseFloat(data.heightInches));
      
      const result = calculateCalorieGoal(
        weightKg,
        heightCm,
        parseInt(data.age),
        data.gender,
        data.activityLevel,
        data.goal
      );
      
      setCalorieGoal(result);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newData = { ...profileData, [name]: value };
    setProfileData(newData);
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!profileData.age || !profileData.gender) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (useMetric) {
      if (!profileData.weightKg || !profileData.heightCm) {
        alert('Please fill in weight and height');
        return;
      }
    } else {
      if (!profileData.weightLbs || !profileData.heightFeet) {
        alert('Please fill in weight and height');
        return;
      }
    }
    
    // Calculate calorie goal
    calculateAndSetGoal(profileData);
    
    // Save to localStorage
    const success = saveUserProfile(profileData);
    if (success) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      
      {saved && (
        <div className="success-message">
          ✓ Profile saved successfully!
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="profile-form">
        {/* Unit Toggle */}
        <div className="unit-toggle">
          <label>
            <input
              type="radio"
              checked={!useMetric}
              onChange={() => setUseMetric(false)}
            />
            Imperial (lbs, ft/in)
          </label>
          <label>
            <input
              type="radio"
              checked={useMetric}
              onChange={() => setUseMetric(true)}
            />
            Metric (kg, cm)
          </label>
        </div>

        {/* Age */}
        <div className="form-group">
          <label>Age *</label>
          <input
            type="number"
            name="age"
            value={profileData.age}
            onChange={handleInputChange}
            placeholder="Enter your age"
            min="13"
            max="120"
            required
          />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label>Gender *</label>
          <select
            name="gender"
            value={profileData.gender}
            onChange={handleInputChange}
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Weight */}
        <div className="form-group">
          <label>Weight *</label>
          {useMetric ? (
            <input
              type="number"
              name="weightKg"
              value={profileData.weightKg}
              onChange={handleInputChange}
              placeholder="Weight in kg"
              step="0.1"
              min="20"
              max="300"
              required
            />
          ) : (
            <input
              type="number"
              name="weightLbs"
              value={profileData.weightLbs}
              onChange={handleInputChange}
              placeholder="Weight in lbs"
              step="0.1"
              min="44"
              max="660"
              required
            />
          )}
        </div>

        {/* Height */}
        <div className="form-group">
          <label>Height *</label>
          {useMetric ? (
            <input
              type="number"
              name="heightCm"
              value={profileData.heightCm}
              onChange={handleInputChange}
              placeholder="Height in cm"
              min="100"
              max="250"
              required
            />
          ) : (
            <div className="height-inputs">
              <input
                type="number"
                name="heightFeet"
                value={profileData.heightFeet}
                onChange={handleInputChange}
                placeholder="Feet"
                min="3"
                max="8"
                required
              />
              <input
                type="number"
                name="heightInches"
                value={profileData.heightInches}
                onChange={handleInputChange}
                placeholder="Inches"
                min="0"
                max="11"
              />
            </div>
          )}
        </div>

        {/* Activity Level */}
        <div className="form-group">
          <label>Activity Level *</label>
          <select
            name="activityLevel"
            value={profileData.activityLevel}
            onChange={handleInputChange}
            required
          >
            <option value="sedentary">Sedentary (little or no exercise)</option>
            <option value="light">Light (exercise 1-3 days/week)</option>
            <option value="moderate">Moderate (exercise 3-5 days/week)</option>
            <option value="active">Active (exercise 6-7 days/week)</option>
            <option value="veryActive">Very Active (physical job or intense training)</option>
          </select>
        </div>

        {/* Goal */}
        <div className="form-group">
          <label>Goal *</label>
          <select
            name="goal"
            value={profileData.goal}
            onChange={handleInputChange}
            required
          >
            <optgroup label="Lose Weight">
              <option value="lose2">
                Lose {useMetric ? '1 kg' : '2 lbs'}/week (Aggressive - 1000 cal deficit)
              </option>
              <option value="lose1_5">
                Lose {useMetric ? '0.75 kg' : '1.5 lbs'}/week (750 cal deficit)
              </option>
              <option value="lose1">
                Lose {useMetric ? '0.5 kg' : '1 lb'}/week (Recommended - 500 cal deficit)
              </option>
              <option value="lose0_5">
                Lose {useMetric ? '0.25 kg' : '0.5 lb'}/week (Slow - 250 cal deficit)
              </option>
            </optgroup>
            <optgroup label="Maintain Weight">
              <option value="maintain">Maintain Current Weight</option>
            </optgroup>
            <optgroup label="Gain Weight">
              <option value="gain0_5">
                Gain {useMetric ? '0.25 kg' : '0.5 lb'}/week (Slow - 250 cal surplus)
              </option>
              <option value="gain1">
                Gain {useMetric ? '0.5 kg' : '1 lb'}/week (Recommended - 500 cal surplus)
              </option>
              <option value="gain1_5">
                Gain {useMetric ? '0.75 kg' : '1.5 lbs'}/week (750 cal surplus)
              </option>
              <option value="gain2">
                Gain {useMetric ? '1 kg' : '2 lbs'}/week (Aggressive - 1000 cal surplus)
              </option>
            </optgroup>
          </select>
        </div>
      </form>

      {/* Display Results */}
      {calorieGoal && (
        <div className="calorie-results">
          <h3>Your Calorie Goals</h3>
          
          {/* Safety Warning for Aggressive Goals */}
          {(profileData.goal === 'lose2' || profileData.goal === 'gain2') && (
            <div className="warning-box">
              <strong>⚠️ Important:</strong> This is an aggressive goal. Please consult with a healthcare 
              professional before starting. Make sure you're getting adequate nutrition and monitor your health closely.
            </div>
          )}
          
          <div className="result-grid">
            <div className="result-item">
              <span className="result-label">BMR (Base Metabolic Rate)</span>
              <span className="result-value">{calorieGoal.bmr} cal/day</span>
            </div>
            <div className="result-item">
              <span className="result-label">TDEE (Total Daily Energy)</span>
              <span className="result-value">{calorieGoal.tdee} cal/day</span>
            </div>
            <div className="result-item highlight">
              <span className="result-label">Daily Calorie Goal</span>
              <span className="result-value">{calorieGoal.dailyCalories} cal/day</span>
            </div>
          </div>
          <p className="result-explanation">
            {profileData.goal === 'lose2' && '⚠️ This is an aggressive 1000 calorie deficit for weight loss of about 2 lbs per week. Consult a doctor before starting.'}
            {profileData.goal === 'lose1_5' && 'This is a 750 calorie deficit for weight loss of about 1.5 lbs per week.'}
            {profileData.goal === 'lose1' && 'This is a 500 calorie deficit for safe weight loss of about 1 lb per week. (Recommended)'}
            {profileData.goal === 'lose0_5' && 'This is a 250 calorie deficit for slow, sustainable weight loss of about 0.5 lb per week.'}
            {profileData.goal === 'maintain' && 'This is your maintenance calories to keep your current weight stable.'}
            {profileData.goal === 'gain0_5' && 'This is a 250 calorie surplus for slow, lean weight gain of about 0.5 lb per week.'}
            {profileData.goal === 'gain1' && 'This is a 500 calorie surplus for weight gain of about 1 lb per week. (Recommended)'}
            {profileData.goal === 'gain1_5' && 'This is a 750 calorie surplus for weight gain of about 1.5 lbs per week.'}
            {profileData.goal === 'gain2' && '⚠️ This is an aggressive 1000 calorie surplus for weight gain of about 2 lbs per week. Best for serious bulking.'}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserProfile;