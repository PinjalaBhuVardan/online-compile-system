import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getComplaints } from "../../services/complaintService";
import '../../styles/global.css';

function ManageComplaints() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTotalComplaints();
    }, []);

    const fetchTotalComplaints = async () => {
        setLoading(true);
        try {
            const data = await getComplaints();
            setComplaints(data || []);
        } catch (error) {
            console.error("Error loading master registry:", error);
        } finally {
            setLoading(false);
        }
    };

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
                        <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>Master Grievance Registry</h2>
                        <p style={{ color: "var(--text-muted)" }}>Overview and monitoring of all user tickets submitted on the portal</p>
                    </div>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <Link to="/admin/assign-complaints" className="btn-register" style={{ textDecoration: 'none' }}>Go to Assignment</Link>
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "4rem" }}>Syncing full tracking matrix...</div>
                ) : complaints.length === 0 ? (
                    <div style={{ textAlign: "center", backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
                        <h3>No complaints available in the system.</h3>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {complaints.map((complaint) => (
                            <div key={complaint._id} style={{ backgroundColor: "var(--bg-section)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "1.5rem 2rem", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "1.5rem" }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                                        <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--logo-text)" }}>{complaint.title}</h3>
                                        <span style={{ fontSize: "0.8rem", padding: "0.25rem 0.75rem", borderRadius: "100px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)", fontWeight: "600" }}>
                                            {complaint.category || "General"}
                                        </span>
                                    </div>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "0.75rem" }}>{complaint.description}</p>
                                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                        Assigned Officer: <strong style={{ color: "var(--text-main)" }}>{complaint.assignedTo || "Unassigned"}</strong>
                                    </div>
                                </div>

                                <div style={{ textAlign: "right" }}>
                                    <span style={{ 
                                        display: "inline-block", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: "700",
                                        backgroundColor: complaint.status === "Resolved" ? "rgba(16, 185, 129, 0.15)" : complaint.status === "In Progress" ? "rgba(245, 158, 11, 0.15)" : "rgba(99, 102, 241, 0.15)",
                                        color: complaint.status === "Resolved" ? "#10b981" : complaint.status === "In Progress" ? "#f59e0b" : "#6366f1"
                                    }}>
                                        {complaint.status || "Pending"}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default ManageComplaints;