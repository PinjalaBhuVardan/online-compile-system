import React from "react";
import { Link, useNavigate } from "react-router-dom";
import '../../styles/global.css';

function AdminDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || { name: "System Administrator" };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="landing-container">
            <header className="navbar-header">
                <div className="logo">Grievance<span>Admin</span></div>
                <div className="nav-right">
                    <span style={{ fontWeight: "600" }}>System Core: {user.name}</span>
                    <button onClick={handleLogout} className="btn-login" style={{ background: "none", border: "none", cursor: "pointer" }}>
                        Logout
                    </button>
                </div>
            </header>

            <main style={{ padding: "3rem 5rem" }}>
                <div style={{ marginBottom: "3rem" }}>
                    <h1 style={{ fontSize: "2.5rem", color: "var(--logo-text)", marginBottom: "0.5rem" }}>Control Room Operations</h1>
                    <p style={{ color: "var(--text-muted)" }}>Supervise operational data pipelines and distribute local region grievances.</p>
                </div>

                <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
                    <div className="info-card">
                        <div className="card-icon">🎯</div>
                        <h3>Task Assignment</h3>
                        <p style={{ marginBottom: "1.5rem" }}>Delegate unassigned tickets to dynamic field agents like Ravi Kumar or Suresh instantly.</p>
                        <Link to="/admin/assign-complaints" className="btn-register" style={{ display: "inline-block", textDecoration: "none" }}>
                            Open Assignment Panel &rarr;
                        </Link>
                    </div>

                    <div className="info-card">
                        <div className="card-icon">📊</div>
                        <h3>Manage Users</h3>
                        <p style={{ marginBottom: "1.5rem" }}>Verify total user registration indexes and track security authorization levels.</p>
                        <Link to="/admin/manage-users" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>
                            Review Database Registries &rarr;
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;