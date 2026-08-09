import React, { useEffect, useState } from 'react';
import { getDashboardStats, getRegistrations, getCourses } from '../api';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalRegistrations: 0,
  });
  const [myRegistrations, setMyRegistrations] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isStaff = user?.role === 'STAFF';

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      if (isStaff) {
        // Staff Dashboard View
        const res = await getDashboardStats();
        setStats(res.data);
      } else {
        // Student Personalized View
        const [regRes, courseRes] = await Promise.all([
          getRegistrations(),
          getCourses()
        ]);

        const allRegs = regRes.data || [];
        const myRegs = allRegs.filter(r => 
          (r.student?.rollNo && r.student.rollNo === user?.rollNo) ||
          (r.student?.email && r.student.email === user?.email)
        );

        setMyRegistrations(myRegs);
        setAvailableCourses(courseRes.data || []);
      }
    } catch (err) {
      console.error('Failed to load dashboard data', err);
      setError('Could not connect to backend server. Make sure Spring Boot is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  return (
    <div className="dashboard-container">
      <h2>{isStaff ? 'Staff Overview Dashboard' : `Welcome, ${user?.name || 'Student'}!`}</h2>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p className="loading-text">Loading dashboard...</p>
      ) : isStaff ? (
        /* Staff Overview Cards */
        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-icon">🎓</div>
            <div className="stat-info">
              <h3>Total Students</h3>
              <p className="stat-number">{stats.totalStudents}</p>
            </div>
          </div>

          <div className="stat-card green">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <h3>Total Courses</h3>
              <p className="stat-number">{stats.totalCourses}</p>
            </div>
          </div>

          <div className="stat-card purple">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>Total Registrations</h3>
              <p className="stat-number">{stats.totalRegistrations}</p>
            </div>
          </div>
        </div>
      ) : (
        /* Student Profile & Summary View */
        <div className="module-container">
          {/* Student Profile Card */}
          <div className="card profile-card" style={{ background: '#1e1b4b', borderColor: '#4338ca' }}>
            <h3>👤 Student Profile Details</h3>
            <div className="form-grid" style={{ marginTop: '0.8rem' }}>
              <div><strong>Roll Number:</strong> <span className="badge">{user?.rollNo}</span></div>
              <div><strong>Full Name:</strong> {user?.name}</div>
              <div><strong>Email ID:</strong> {user?.email}</div>
              <div><strong>Degree:</strong> {user?.degree}</div>
              <div><strong>Department:</strong> {user?.department}</div>
              <div><strong>Year of Study:</strong> Year {user?.year}</div>
            </div>
          </div>

          {/* Quick Summary Cards */}
          <div className="stats-grid">
            <div className="stat-card blue">
              <div className="stat-icon">📖</div>
              <div className="stat-info">
                <h3>My Enrolled Courses</h3>
                <p className="stat-number">{myRegistrations.length}</p>
              </div>
            </div>

            <div className="stat-card green">
              <div className="stat-icon">📚</div>
              <div className="stat-info">
                <h3>Available Courses in KEC</h3>
                <p className="stat-number">{availableCourses.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
