import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Auth = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';
  const isLogin = mode === 'login';
  
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login(formData.email, formData.password);
      // Route based on email domain or just default to student
      if (formData.email.includes('admin')) {
        navigate('/admin-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } else {
      signup(formData.name, formData.email, formData.password, formData.role);
      if (formData.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg className="logo-svg" width="48" height="48" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '1rem' }}>
            <rect width="32" height="32" rx="8" fill="url(#auth-logo-grad)" />
            <path d="M10 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M22 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <rect x="7" y="8" width="18" height="16" rx="3" stroke="white" strokeWidth="2"/>
            <path d="M7 13H25" stroke="white" strokeWidth="2"/>
            <circle cx="12" cy="17" r="1.5" fill="#22D3EE"/>
            <circle cx="16" cy="17" r="1.5" fill="#22D3EE"/>
            <circle cx="20" cy="17" r="1.5" fill="white"/>
            <path d="M11 21H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7"/>
            <defs>
              <linearGradient id="auth-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.5rem 0' }}>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p>{isLogin ? 'Sign in to access your dashboard' : 'Join AcadEvent Hub today'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@college.edu"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="role">I am a...</label>
              <select id="role" name="role" value={formData.role} onChange={handleChange}>
                <option value="student">Student</option>
                <option value="admin">College Admin / Organizer</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-gradient btn-full mt-4">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          {isLogin ? (
            <p>Don&apos;t have an account? <a href="/auth?mode=signup">Sign up</a></p>
          ) : (
            <p>Already have an account? <a href="/auth?mode=login">Sign in</a></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
