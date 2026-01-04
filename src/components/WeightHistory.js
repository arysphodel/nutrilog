import React from 'react';

function WeightHistory({ weightLogs, onDelete }) {
  if (weightLogs.length === 0) {
    return (
      <div className="weight-history">
        <h3>Weight History</h3>
        <p className="no-data">No weight entries yet. Start logging your weight to track progress!</p>
      </div>
    );
  }

  // Sort by date, most recent first
  const sortedLogs = [...weightLogs].sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this weight entry?')) {
      onDelete(index);
    }
  };

  return (
    <div className="weight-history">
      <h3>Weight History ({weightLogs.length} entries)</h3>
      
      <div className="weight-entries">
        {sortedLogs.map((log, index) => (
          <div key={index} className="weight-entry">
            <div className="weight-entry-info">
              <div className="weight-entry-date">{formatDate(log.date)}</div>
              <div className="weight-entry-value">
                {log.weight} {log.unit}
              </div>
            </div>
            <button 
              className="btn-delete-weight"
              onClick={() => handleDelete(index)}
              title="Delete entry"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeightHistory;