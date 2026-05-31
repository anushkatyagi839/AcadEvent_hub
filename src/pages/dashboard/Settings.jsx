import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Computer Science Student',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="dashboard-section card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Account Settings</h2>
      
      <form onSubmit={(e) => { e.preventDefault(); alert('Settings saved successfully!'); }} style={{ maxWidth: '600px' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange}
            style={{ width: '100%' }}
            disabled
          />
          <small style={{ color: 'var(--color-text-light)', marginTop: '0.25rem', display: 'block' }}>Email cannot be changed.</small>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="bio" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Bio / Major</label>
          <input 
            type="text" 
            id="bio" 
            name="bio" 
            value={formData.bio} 
            onChange={handleChange}
            style={{ width: '100%' }}
          />
        </div>

        <button type="submit" className="btn btn-primary">Save Changes</button>
      </form>
    </div>
  );
};

export default Settings;
