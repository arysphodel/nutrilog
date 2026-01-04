import React, { useState, useEffect } from 'react';
import { getWeightLogs } from '../utils/storage';
import WeightLog from './WeightLog';
import WeightHistory from './WeightHistory';
import WeightChart from './WeightChart';

function ProgressPage() {
  const [weightLogs, setWeightLogs] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    loadWeightLogs();
  }, [refreshKey]);

  const loadWeightLogs = () => {
    const logs = getWeightLogs();
    setWeightLogs(logs);
  };

  const handleWeightAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleDeleteWeight = (indexToDelete) => {
    const updatedLogs = weightLogs.filter((_, index) => index !== indexToDelete);
    localStorage.setItem('calorieTracker_weightLogs', JSON.stringify(updatedLogs));
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="progress-page">
      <div className="progress-header">
        <h2>Progress Tracking</h2>
        <p>Track your weight over time and visualize your progress</p>
      </div>

      <div className="progress-content">
        {/* Left Column - Chart and Stats */}
        <div className="progress-main">
          <WeightChart weightLogs={weightLogs} />
          
          {weightLogs.length >= 2 && (
            <div className="progress-insights">
              <h3>📊 Insights</h3>
              <div className="insights-grid">
                <div className="insight-card">
                  <div className="insight-icon">📅</div>
                  <div className="insight-info">
                    <div className="insight-label">Tracking Since</div>
                    <div className="insight-value">
                      {new Date(Math.min(...weightLogs.map(l => new Date(l.date)))).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                </div>

                <div className="insight-card">
                  <div className="insight-icon">📈</div>
                  <div className="insight-info">
                    <div className="insight-label">Total Entries</div>
                    <div className="insight-value">{weightLogs.length} logs</div>
                  </div>
                </div>

                <div className="insight-card">
                  <div className="insight-icon">🎯</div>
                  <div className="insight-info">
                    <div className="insight-label">Average Check-in</div>
                    <div className="insight-value">
                      {(() => {
                        const sortedLogs = [...weightLogs].sort((a, b) => new Date(a.date) - new Date(b.date));
                        const daysDiff = (new Date(sortedLogs[sortedLogs.length - 1].date) - new Date(sortedLogs[0].date)) / (1000 * 60 * 60 * 24);
                        const avgDays = daysDiff / Math.max(weightLogs.length - 1, 1);
                        return avgDays < 1 ? 'Daily' : avgDays < 7 ? `Every ${Math.round(avgDays)} days` : `Every ${Math.round(avgDays / 7)} weeks`;
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Form and History */}
        <div className="progress-sidebar">
          <WeightLog onWeightAdded={handleWeightAdded} />
          <WeightHistory 
            weightLogs={weightLogs} 
            onDelete={handleDeleteWeight}
          />
        </div>
      </div>
    </div>
  );
}

export default ProgressPage;