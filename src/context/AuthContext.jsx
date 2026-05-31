import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null means Guest

  const login = (email) => {
    // Simulate login logic based on role
    // For demo purposes, we'll assign role based on email domain or just a hardcoded check
    if (email.includes('admin')) {
      setUser({ name: 'Admin User', email, role: 'admin' });
    } else {
      setUser({ name: 'Student User', email, role: 'student' });
    }
  };

  const signup = (name, email, password, role) => {
    setUser({ name, email, role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
