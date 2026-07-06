import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import '../../styles/global.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(formData);
      if (data.token) {
        alert("Login Successful!");
        if (data.user.role === 'admin') {
          navigate('/admin-dashboard');
        } else if (data.user.role === 'agent') {
          navigate('/agent-dashboard');
        } else {
          navigate('/user-dashboard');
        }
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Invalid Email, Password, or Role selection.");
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