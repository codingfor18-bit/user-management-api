import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { getUsers, createUser, deleteUser } from './services/api';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (userData) => {
    await createUser(userData);
    await fetchUsers();
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
        await fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user.');
      }
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Nexus User Portal</h1>
        <p>A modern interface for efficient user management and identity control.</p>
      </header>

      <main className="main-content">
        <UserForm onUserAdded={handleAddUser} />
        
        <div className="list-section">
          <div className="section-header">
            <h2>Active Directory</h2>
            <span className="badge">{users.length} Users</span>
          </div>
          <UserList 
            users={users} 
            onDelete={handleDeleteUser} 
            loading={loading} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
