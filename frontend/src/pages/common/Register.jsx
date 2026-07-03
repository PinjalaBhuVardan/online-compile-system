import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../styles/global.css';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", formData);
      if (response.status === 200 || response.status === 201) {
        alert("Registration Complete! Data inserted into MongoDB Cloud Atlas.");
        navigate('/login');
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Database connection tracking failed.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join our decentralized resolution workspace</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" required placeholder="John Doe" value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required placeholder="name@example.com" value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" required placeholder="9876543210" value={formData.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Secure Password</label>
            <input type="password" id="password" name="password" required placeholder="••••••••" value={formData.password} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="role">Register As</label>
            <select id="role" name="role" value={formData.role} onChange={handleChange}>
              <option value="user">Ordinary User / Citizen</option>
              <option value="agent">Support Agent / Official</option>
              <option value="admin">Platform Administrator</option>
            </select>
          </div>
          <button type="submit" className="btn-submit">Complete Registration</button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/login" className="auth-link">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;