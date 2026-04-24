import React, { useState } from 'react';
import { UserPlus, Mail, Lock, Loader2 } from 'lucide-react';

const UserForm = ({ onUserAdded }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onUserAdded(formData);
      setFormData({ name: '', email: '', password: '' });
    } catch (err) {
      const detail = err.response?.data?.detail;
      if (Array.isArray(detail)) {
        setError(detail[0].msg || 'Validation error');
      } else if (typeof detail === 'string') {
        setError(detail);
      } else {
        setError('Failed to create user. Make sure the email is unique.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card form-container">
      <div className="card-header">
        <UserPlus className="header-icon" />
        <h2>Add New User</h2>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label><UserPlus size={18} /> Name</label>
          <input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        
        <div className="input-group">
          <label><Mail size={18} /> Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        
        <div className="input-group">
          <label><Lock size={18} /> Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? <Loader2 className="spin" /> : 'Create User'}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
