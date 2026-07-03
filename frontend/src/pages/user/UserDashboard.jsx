import React from "react";
import { Link, useNavigate } from "react-router-dom";
import '../../styles/global.css';

function UserDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || { name: "Citizen User" };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="landing-container">
            <header className="navbar-header">
                <div className="logo">Grievance<span>Portal</span></div>
                <div className="nav-right">
                    <span style={{ fontWeight: "600" }}>Welcome, {user.name}</span>
                    <button onClick={handleLogout} className="btn-login" style={{ background: "none", border: "none", cursor: "pointer" }}>
                        Logout
                    </button>
                </div>
            </header>

            <main style={{ padding: "3rem 5rem" }}>
                <div style={{ marginBottom: "3rem" }}>
                    <h1 style={{ fontSize: "2.5rem", color: "var(--logo-text)", marginBottom: "0.5rem" }}>Citizen Workspace</h1>
                    <p style={{ color: "var(--text-muted)" }}>Manage, monitor, and submit legal or utility related issues directly.</p>
                </div>

                <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
                    <div className="info-card">
                        <div className="card-icon">📝</div>
                        <h3>File Grievance</h3>
                        <p style={{ marginBottom: "1.5rem" }}>Lodge public, local infrastructure or municipal issues instantly.</p>
                        <Link to="/create-complaint" className="btn-register" style={{ display: "inline-block", textDecoration: "none" }}>
                            Lodge Now &rarr;
                        </Link>
                    </div>

                    <div className="info-card">
                        <div className="card-icon">🗂️</div>
                        <h3>Track Submissions</h3>
                        <p style={{ marginBottom: "1.5rem" }}>Check ongoing actions, verification parameters, and status changes.</p>
                        <Link to="/my-complaints" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>
                            View History &rarr;
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default UserDashboard;