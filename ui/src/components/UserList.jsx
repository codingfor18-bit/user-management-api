import React from 'react';
import { User, Mail, Trash2, ShieldCheck } from 'lucide-react';

const UserList = ({ users, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="list-loading">
        <div className="skeleton-loader"></div>
        <div className="skeleton-loader"></div>
        <div className="skeleton-loader"></div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="empty-state glass-card">
        <ShieldCheck size={48} className="empty-icon" />
        <p>No users found. Start by adding one!</p>
      </div>
    );
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <div key={user.id} className="glass-card user-card">
          <div className="user-avatar">
            <User size={32} />
          </div>
          <div className="user-info">
            <h3>{user.name}</h3>
            <p><Mail size={14} /> {user.email}</p>
          </div>
          <button 
            onClick={() => onDelete(user.id)} 
            className="btn-icon delete"
            title="Delete User"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserList;
