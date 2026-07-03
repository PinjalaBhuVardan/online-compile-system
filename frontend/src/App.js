import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/common/LandingPage';
import Login from './pages/common/Login';
import Register from './pages/common/Register';
import UserDashboard from './pages/user/UserDashboard';
import CreateComplaint from './pages/user/CreateComplaint';
import MyComplaints from './pages/user/MyComplaints';
import Profile from './pages/user/Profile';
import AgentDashboard from './pages/agent/AgentDashboard';
import AssignedComplaints from './pages/agent/AssignedComplaints';
import UpdateStatus from './pages/agent/UpdateStatus';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import AssignComplaints from './pages/admin/AssignComplaints';
import ManageComplaints from './pages/admin/ManageComplaints';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user-dashboard" element={
          <ProtectedRoute allowedRoles={['user']}><UserDashboard /></ProtectedRoute>
        } />
        <Route path="/create-complaint" element={
          <ProtectedRoute allowedRoles={['user']}><CreateComplaint /></ProtectedRoute>
        } />
        <Route path="/my-complaints" element={
          <ProtectedRoute allowedRoles={['user']}><MyComplaints /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['user']}><Profile /></ProtectedRoute>
        } />
        <Route path="/agent-dashboard" element={
          <ProtectedRoute allowedRoles={['agent']}><AgentDashboard /></ProtectedRoute>
        } />
        <Route path="/agent/assigned-complaints" element={
          <ProtectedRoute allowedRoles={['agent']}><AssignedComplaints /></ProtectedRoute>
        } />
        <Route path="/agent/update-status" element={
          <ProtectedRoute allowedRoles={['agent']}><UpdateStatus /></ProtectedRoute>
        } />
        <Route path="/admin-dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/manage-users" element={
          <ProtectedRoute allowedRoles={['admin']}><ManageUsers /></ProtectedRoute>
        } />
        <Route path="/admin/assign-complaints" element={
          <ProtectedRoute allowedRoles={['admin']}><AssignComplaints /></ProtectedRoute>
        } />
        <Route path="/admin/manage-complaints" element={
          <ProtectedRoute allowedRoles={['admin']}><ManageComplaints /></ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;