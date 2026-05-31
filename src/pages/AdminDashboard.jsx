import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, Users, Eye, BarChart2, Settings, Calendar } from 'lucide-react';
import { MOCK_EVENTS } from '../data/mockData';
import './Dashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState(MOCK_EVENTS);

  // Redirect if not logged in or not an admin
  if (!user || user.role !== 'admin') {
    return <Navigate to="/auth" />;
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-profile admin-profile">
          <div className="profile-avatar">{user.name.charAt(0)}</div>
          <div className="profile-info">
            <h3>{user.name}</h3>
            <p>Event Organizer</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="sidebar-link active"><BarChart2 size={18} /> Overview</a>
          <a href="#" className="sidebar-link"><Calendar size={18} /> Manage Events</a>
          <a href="#" className="sidebar-link"><Users size={18} /> Participants</a>
          <a href="#" className="sidebar-link"><Settings size={18} /> Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header flex-between">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage your college events and analyze engagement.</p>
          </div>
          <button className="btn btn-primary">
            <Plus size={18} className="mr-2" /> Create New Event
          </button>
        </header>

        {/* Analytics Stats */}
        <div className="stats-grid grid-4">
          <div className="stat-card card">
            <h3>Total Events</h3>
            <p className="stat-value-large">{events.length}</p>
          </div>
          <div className="stat-card card">
            <h3>Total Registrations</h3>
            <p className="stat-value-large">
              {events.reduce((sum, e) => sum + e.registered, 0)}
            </p>
          </div>
          <div className="stat-card card">
            <h3>Capacity Filled</h3>
            <p className="stat-value-large text-success">76%</p>
          </div>
          <div className="stat-card card">
            <h3>Avg. Rating</h3>
            <p className="stat-value-large text-primary">4.8</p>
          </div>
        </div>

        {/* Manage Events Table */}
        <section className="dashboard-section">
          <h2>Manage Events</h2>
          <div className="table-container card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Registrations</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event.id}>
                    <td className="font-medium">{event.title}</td>
                    <td>{new Date(event.date).toLocaleDateString()}</td>
                    <td><span className="badge">{event.category}</span></td>
                    <td>
                      <div className="progress-bar-container">
                        <div 
                          className="progress-bar" 
                          style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm">{event.registered} / {event.capacity}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="icon-btn" title="View"><Eye size={16} /></button>
                        <button className="icon-btn edit-btn" title="Edit"><Edit2 size={16} /></button>
                        <button className="icon-btn delete-btn" title="Delete" onClick={() => handleDelete(event.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
