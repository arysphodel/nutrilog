// Calorie Calculator using Mifflin-St Jeor Equation

export const calculateBMR = (weight, height, age, gender) => {
  // weight in kg, height in cm, age in years
  
  if (gender === 'male') {
    return (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    return (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }
};

export const calculateTDEE = (bmr, activityLevel) => {
  const activityMultipliers = {
    sedentary: 1.2,        // Little or no exercise
    light: 1.375,          // Light exercise 1-3 days/week
    moderate: 1.55,        // Moderate exercise 3-5 days/week
    active: 1.725,         // Heavy exercise 6-7 days/week
    veryActive: 1.9        // Very heavy exercise, physical job
  };
  
  return Math.round(bmr * activityMultipliers[activityLevel]);
};

export const calculateDailyCalories = (tdee, goal) => {
  // goal options with different calorie adjustments
  
  const adjustments = {
    lose2: -1000,      // 1000 calorie deficit = ~2 lbs per week (aggressive)
    lose1_5: -750,     // 750 calorie deficit = ~1.5 lbs per week
    lose1: -500,       // 500 calorie deficit = ~1 lb per week (recommended)
    lose0_5: -250,     // 250 calorie deficit = ~0.5 lb per week (slow)
    maintain: 0,       // maintain current weight
    gain0_5: 250,      // 250 calorie surplus = ~0.5 lb per week (slow)
    gain1: 500,        // 500 calorie surplus = ~1 lb per week (recommended)
    gain1_5: 750,      // 750 calorie surplus = ~1.5 lbs per week
    gain2: 1000        // 1000 calorie surplus = ~2 lbs per week (aggressive)
  };
  
  return Math.round(tdee + adjustments[goal]);
};

export const calculateCalorieGoal = (weight, height, age, gender, activityLevel, goal) => {
  const bmr = calculateBMR(weight, height, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  const dailyCalories = calculateDailyCalories(tdee, goal);
  
  return {
    bmr: Math.round(bmr),
    tdee,
    dailyCalories,
    goal
  };
};

// Unit conversion helpers
export const lbsToKg = (lbs) => lbs * 0.453592;
export const kgToLbs = (kg) => kg / 0.453592;
export const inchesToCm = (inches) => inches * 2.54;
export const cmToInches = (cm) => cm / 2.54;
export const feetAndInchesToCm = (feet, inches) => {
  const totalInches = (feet * 12) + inches;
  return inchesToCm(totalInches);
};