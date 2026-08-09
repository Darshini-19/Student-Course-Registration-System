import React, { useState, useEffect } from 'react';
import './App.css';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Courses from './components/Courses';
import Registration from './components/Registration';
import ChangePassword from './components/ChangePassword';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setActiveTab('dashboard');
  };

  if (!currentUser) {
    return <Auth onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  const isStaff = currentUser.role === 'STAFF';

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-left">
          <h1>🎓 Student Course Registration System</h1>
          <span className="user-badge">
            {isStaff 
              ? `👨‍🏫 Staff: ${currentUser.name} (${currentUser.staffId || currentUser.email})`
              : `🎓 Student: ${currentUser.name} (${currentUser.rollNo})`}
          </span>
        </div>

        <nav className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>

          {isStaff && (
            <button 
              className={`nav-tab ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              Students
            </button>
          )}

          <button 
            className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
          >
            {isStaff ? 'Courses' : 'Available Courses'}
          </button>

          <button 
            className={`nav-tab ${activeTab === 'registration' ? 'active' : ''}`}
            onClick={() => setActiveTab('registration')}
          >
            {isStaff ? 'Registration' : 'Registered Courses'}
          </button>

          <button 
            className={`nav-tab ${activeTab === 'change-password' ? 'active' : ''}`}
            onClick={() => setActiveTab('change-password')}
          >
            Change Password
          </button>

          <button className="btn btn-danger btn-sm logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard user={currentUser} />}
        {isStaff && activeTab === 'students' && <Students user={currentUser} />}
        {activeTab === 'courses' && <Courses user={currentUser} />}
        {activeTab === 'registration' && <Registration user={currentUser} />}
        {activeTab === 'change-password' && <ChangePassword user={currentUser} />}
      </main>
    </div>
  );
}

export default App;
