import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <svg className="logo-svg" width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="url(#logo-grad)" />
            <path d="M10 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M22 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <rect x="7" y="8" width="18" height="16" rx="3" stroke="white" strokeWidth="2"/>
            <path d="M7 13H25" stroke="white" strokeWidth="2"/>
            <circle cx="12" cy="17" r="1.5" fill="#22D3EE"/>
            <circle cx="16" cy="17" r="1.5" fill="#22D3EE"/>
            <circle cx="20" cy="17" r="1.5" fill="white"/>
            <path d="M11 21H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7"/>
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>
          <span className="logo-text">AcadEvent <span className="gradient-text">Hub</span></span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/events" className="nav-link">Events</Link>
          <Link to="/clubs" className="nav-link">Clubs</Link>
          <Link to="/roadmap" className="nav-link">Opportunities</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          
          {user ? (
            <>
              <Link 
                to={user.role === 'admin' ? '/admin-dashboard' : '/student-dashboard'} 
                className="nav-link"
              >
                Dashboard
              </Link>
              <div className="user-menu">
                <span className="user-name">
                  <User size={18} />
                  {user.name}
                </span>
                <button onClick={handleLogout} className="btn-logout" title="Logout">
                  <LogOut size={18} />
                </button>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth" className="btn btn-outline">Login</Link>
              <Link to="/auth?mode=signup" className="btn btn-gradient">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
