import React, { useState } from 'react';
import './index.css';
import UserProfile from './components/UserProfile';
import LogFoodPage from './components/LogFoodPage';
import Dashboard from './components/Dashboard';
import ProgressPage from './components/ProgressPage';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'log-food':
        return <LogFoodPage />;
      case 'progress':
        return <ProgressPage />;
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