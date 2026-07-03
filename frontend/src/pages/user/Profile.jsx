import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import '../../styles/global.css';

function Profile() {
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: "", email: "", role: "" });

    useEffect(() => {
        // Fetch current authenticated session details
        const savedUser = JSON.parse(localStorage.getItem("user"));
        const savedRole = localStorage.getItem("role");
        
        if (savedUser) {
            setUser({
                name: savedUser.name || "Citizen User",
                email: savedUser.email || "Not Provided",
                role: savedRole || "user"
            });
        }
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="landing-container">
            {/* Header / Navbar */}
            <header className="navbar-header">
                <div className="logo">Grievance<span>Portal</span></div>
                <div className="nav-right">
                    <Link to="/user-dashboard" className="btn-login" style={{ textDecoration: "none" }}>
                        Dashboard
                    </Link>
                    <button onClick={handleLogout} className="btn-login" style={{ background: "none", border: "none", cursor: "pointer", fontWeight: "600" }}>
                        Logout
                    </button>
                </div>
            </header>

            {/* Profile Content Body */}
            <main style={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
                <div className="auth-card" style={{ maxWidth: "500px", width: "100%", textAlign: "center" }}>
                    
                    {/* User Avatar Circle Design */}
                    <div style={{ 
                        width: "90px", height: "90px", borderRadius: "50%", 
                        background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)", 
                        margin: "0 auto 1.5rem auto", display: "flex", alignItems: "center", 
                        justifyContent: "center", fontSize: "2.5rem", color: "white", fontWeight: "700" 
                    }}>
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="auth-header" style={{ marginBottom: "2rem" }}>
                        <h2>Account Profile</h2>
                        <p>Your registered identity details on the portal</p>
                    </div>

                    {/* Data Fields */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", textAlign: "left", marginBottom: "2rem" }}>
                        <div style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
                            <label style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600", uppercase: "true" }}>FULL NAME</label>
                            <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--logo-text)", marginTop: "0.25rem" }}>{user.name}</div>
                        </div>

                        <div style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
                            <label style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>EMAIL ADDRESS</label>
                            <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--logo-text)", marginTop: "0.25rem" }}>{user.email}</div>
                        </div>

                        <div style={{ borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
                            <label style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>ACCOUNT CLASSIFICATION</label>
                            <div style={{ marginTop: "0.25rem" }}>
                                <span style={{ 
                                    fontSize: "0.85rem", padding: "0.25rem 0.75rem", borderRadius: "100px", 
                                    backgroundColor: "var(--badge-bg)", color: "var(--badge-text)", fontWeight: "700" 
                                }}>
                                    Verified {user.role.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Action Controllers */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1fr" }}>
                        <Link to="/user-dashboard" className="btn-primary" style={{ textDecoration: "none", textAlign: "center", display: "block", marginBottom: "0.75rem" }}>
                            Return To Dashboard
                        </Link>
                        <Link to="/my-complaints" className="btn-secondary" style={{ textDecoration: "none", textAlign: "center", display: "block" }}>
                            View My Lodged Tickets
                        </Link>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Profile;