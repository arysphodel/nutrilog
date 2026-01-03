import React, { useState } from 'react';
import './index.css';
import UserProfile from './components/UserProfile';
import FoodSearch from './components/FoodSearch';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <div className="page">Dashboard - Coming Soon</div>;
      case 'log-food':
        return (
          <div>
            <h2>Log Food</h2>
            <FoodSearch onSelectFood={(food) => {
              console.log('Selected food:', food);
              alert(`Added: ${food.name} (${food.calories} cal)`);
            }} />
          </div>
        );
      case 'progress':
        return <div className="page">Progress - Coming Soon</div>;
      case 'profile':
        return <UserProfile />;
      default:
        return <div className="page">Dashboard - Coming Soon</div>;
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>Calorie Tracker</h1>
      </header>

      {/* Navigation */}
      <nav className="nav">
        <button 
          className={currentPage === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setCurrentPage('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={currentPage === 'log-food' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setCurrentPage('log-food')}
        >
          Log Food
        </button>
        <button 
          className={currentPage === 'progress' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setCurrentPage('progress')}
        >
          Progress
        </button>
        <button 
          className={currentPage === 'profile' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setCurrentPage('profile')}
        >
          Profile
        </button>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;