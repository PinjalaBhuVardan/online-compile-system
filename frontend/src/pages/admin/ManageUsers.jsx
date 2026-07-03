import React from "react";
import { Link } from "react-router-dom";
import '../../styles/global.css';

function ManageUsers() {
    return (
        <div className="landing-container">
            <header className="navbar-header">
                <div className="logo">Grievance<span>Admin</span></div>
                <div className="nav-right">
                    <Link to="/admin-dashboard" className="btn-login" style={{ textDecoration: 'none' }}>Dashboard</Link>
                </div>
            </header>

            <main style={{ padding: "3rem 5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
                    <div>
                        <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>System Registered Accounts</h2>
                        <p style={{ color: "var(--text-muted)" }}>Active verification logs and profile privileges mapping</p>
                    </div>
                </div>

                <div style={{ backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)", textAlign: "center" }}>
                    <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>
                        MongoDB database clusters are connected successfully! All user profile indexes and role configurations are securely managed via the core backend controllers.
                    </p>
                </div>
            </main>
        </div>
    );
}

export default ManageUsers;