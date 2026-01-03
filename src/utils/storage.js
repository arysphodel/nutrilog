// LocalStorage utility functions

const STORAGE_KEYS = {
  USER_PROFILE: 'calorieTracker_userProfile',
  FOOD_LOGS: 'calorieTracker_foodLogs',
  WEIGHT_LOGS: 'calorieTracker_weightLogs',
  FAVORITES: 'calorieTracker_favorites',
  CUSTOM_FOODS: 'calorieTracker_customFoods'
};

// User Profile
export const saveUserProfile = (profile) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    return true;
  } catch (error) {
    console.error('Error saving user profile:', error);
    return false;
  }
};

export const getUserProfile = () => {
  try {
    const profile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const deleteUserProfile = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    return true;
  } catch (error) {
    console.error('Error deleting user profile:', error);
    return false;
  }
};

// Food Logs
export const saveFoodLog = (date, foodLog) => {
  try {
    const allLogs = getFoodLogs();
    allLogs[date] = foodLog;
    localStorage.setItem(STORAGE_KEYS.FOOD_LOGS, JSON.stringify(allLogs));
    return true;
  } catch (error) {
    console.error('Error saving food log:', error);
    return false;
  }
};

export const getFoodLogs = () => {
  try {
    const logs = localStorage.getItem(STORAGE_KEYS.FOOD_LOGS);
    return logs ? JSON.parse(logs) : {};
  } catch (error) {
    console.error('Error getting food logs:', error);
    return {};
  }
};

export const getFoodLogByDate = (date) => {
  try {
    const allLogs = getFoodLogs();
    return allLogs[date] || { breakfast: [], lunch: [], dinner: [], snacks: [] };
  } catch (error) {
    console.error('Error getting food log by date:', error);
    return { breakfast: [], lunch: [], dinner: [], snacks: [] };
  }
};

// Weight Logs
export const saveWeightLog = (weightEntry) => {
  try {
    const weightLogs = getWeightLogs();
    weightLogs.push(weightEntry);
    // Sort by date
    weightLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
    localStorage.setItem(STORAGE_KEYS.WEIGHT_LOGS, JSON.stringify(weightLogs));
    return true;
  } catch (error) {
    console.error('Error saving weight log:', error);
    return false;
  }
};

export const getWeightLogs = () => {
  try {
    const logs = localStorage.getItem(STORAGE_KEYS.WEIGHT_LOGS);
    return logs ? JSON.parse(logs) : [];
  } catch (error) {
    console.error('Error getting weight logs:', error);
    return [];
  }
};

// Clear all data (for testing or reset)
export const clearAllData = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};