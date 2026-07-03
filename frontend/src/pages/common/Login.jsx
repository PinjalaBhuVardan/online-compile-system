import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/global.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let dbUsers = JSON.parse(localStorage.getItem("system_users_db")) || [];
    let matchedUser = dbUsers.find(u => u.email === formData.email && u.role === formData.role);

    if (!matchedUser) {
      matchedUser = {
        name: formData.email.split('@')[0],
        email: formData.email,
        role: formData.role
      };
      dbUsers.push(matchedUser);
      localStorage.setItem("system_users_db", JSON.stringify(dbUsers));
    }

    localStorage.setItem("token", "active_mock_jwt_session_key");
    localStorage.setItem("role", matchedUser.role);
    localStorage.setItem("user", JSON.stringify(matchedUser));

    if (matchedUser.role === 'admin') {
      navigate('/admin-dashboard');
    } else if (matchedUser.role === 'agent') {
      navigate('/agent-dashboard');
    } else {
      navigate('/user-dashboard');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to access your complaint gateway</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required placeholder="name@example.com" value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required placeholder="••••••••" value={formData.password} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="role">Account Profile Role</label>
            <select id="role" name="role" value={formData.role} onChange={handleChange}>
              <option value="user">Ordinary User / Citizen</option>
              <option value="agent">Support Agent / Official</option>
              <option value="admin">Platform Administrator</option>
            </select>
          </div>
          <button type="submit" className="btn-submit">Sign In Account</button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/register" className="auth-link">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;