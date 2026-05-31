import React from 'react';
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();

  // Redirect if not logged in or not a student
  if (!user || user.role !== 'student') {
    return <Navigate to="/auth" />;
  }

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-profile">
          <div className="profile-avatar">{user.name.charAt(0)}</div>
          <div className="profile-info">
            <h3>{user.name}</h3>
            <p>Computer Science</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/student-dashboard" end className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            Overview
          </NavLink>
          <NavLink to="/student-dashboard/events" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            My Events
          </NavLink>
          <NavLink to="/student-dashboard/clubs" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            My Clubs
          </NavLink>
          <NavLink to="/student-dashboard/settings" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            Settings
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Welcome back, {user.name.split(' ')[0]}! 👋</h1>
          <p>Here&apos;s what&apos;s happening with your campus life.</p>
        </header>

        <Outlet />
      </main>
    </div>
  );
};

export default StudentDashboard;
