import React, { useState } from 'react';
import { saveWeightLog, getWeightLogs } from '../utils/storage';

function WeightLog({ onWeightAdded }) {
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [useMetric, setUseMetric] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!weight || !date) {
      alert('Please enter both weight and date');
      return;
    }

    const weightValue = parseFloat(weight);
    if (isNaN(weightValue) || weightValue <= 0) {
      alert('Please enter a valid weight');
      return;
    }

    // Check if entry already exists for this date
    const existingLogs = getWeightLogs();
    const existingIndex = existingLogs.findIndex(log => log.date === date);
    
    if (existingIndex !== -1) {
      if (!window.confirm('A weight entry already exists for this date. Do you want to replace it?')) {
        return;
      }
      // Remove the old entry
      existingLogs.splice(existingIndex, 1);
      localStorage.setItem('calorieTracker_weightLogs', JSON.stringify(existingLogs));
    }

    const weightEntry = {
      weight: weightValue,
      date: date,
      unit: useMetric ? 'kg' : 'lbs',
      timestamp: new Date().toISOString()
    };

    saveWeightLog(weightEntry);
    setWeight('');
    setDate(new Date().toISOString().split('T')[0]);
    
    if (onWeightAdded) {
      onWeightAdded();
    }

    alert('Weight logged successfully!');
  };

  return (
    <div className="weight-log-form">
      <h3>Log Your Weight</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="unit-toggle">
          <label>
            <input
              type="radio"
              checked={!useMetric}
              onChange={() => setUseMetric(false)}
            />
            Imperial (lbs)
          </label>
          <label>
            <input
              type="radio"
              checked={useMetric}
              onChange={() => setUseMetric(true)}
            />
            Metric (kg)
          </label>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Weight *</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={useMetric ? 'Weight in kg' : 'Weight in lbs'}
              step="0.1"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Log Weight
        </button>
      </form>
    </div>
  );
}

export default WeightLog;