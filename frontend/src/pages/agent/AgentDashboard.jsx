import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getComplaints, updateComplaintStatus } from "../../services/complaintService";
import '../../styles/global.css';

function AgentDashboard() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || { name: "Agent Officer" };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        setLoading(true);
        try {
            const data = await getComplaints();
            const assignedTickets = data.filter(
                ticket => ticket.assignedTo === user.name || ticket.agentName === user.name
            );
            setComplaints(assignedTickets || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        if (!status) return;
        try {
            await updateComplaintStatus(id, status);
            alert("Status Updated Successfully!");
            fetchComplaints();
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="landing-container">
            <header className="navbar-header">
                <div className="logo">Grievance<span>Portal</span></div>
                <div className="nav-right">
                    <span style={{ fontWeight: "600" }}>Officer Panel: {user.name}</span>
                    <button onClick={handleLogout} className="btn-login" style={{ background: "none", border: "none", cursor: "pointer" }}>
                        Logout
                    </button>
                </div>
            </header>

            <main style={{ padding: "3rem 5rem" }}>
                <div style={{ marginBottom: "3rem" }}>
                    <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>Agent Command Center</h2>
                    <p style={{ color: "var(--text-muted)" }}>Update ticket resolution life cycles and log operational tasks.</p>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "4rem" }}>Fetching assigned records...</div>
                ) : complaints.length === 0 ? (
                    <div style={{ textAlign: "center", backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
                        <h3>No Tasks Available</h3>
                        <p style={{ color: "var(--text-muted)" }}>No public grievances are currently assigned to your account classification profile.</p>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {complaints.map((complaint) => (
                            <div key={complaint._id} style={{ backgroundColor: "var(--bg-section)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "1.5rem 2rem", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "1.5rem" }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                                        <h4 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--logo-text)" }}>{complaint.title}</h4>
                                        <span style={{ fontSize: "0.8rem", padding: "0.25rem 0.75rem", borderRadius: "100px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)", fontWeight: "600" }}>
                                            {complaint.category || "General"}
                                        </span>
                                    </div>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "0.5rem" }}>{complaint.description}</p>
                                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                        Assigned To: <strong style={{ color: "var(--text-main)" }}>{complaint.assignedTo || user.name}</strong>
                                    </div>
                                </div>
                                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
                                    <span style={{ 
                                        display: "inline-block", padding: "0.4rem 0.8rem", borderRadius: "8px", fontSize: "0.85rem", fontWeight: "700",
                                        backgroundColor: complaint.status === "Resolved" ? "rgba(16, 185, 129, 0.15)" : complaint.status === "In Progress" ? "rgba(245, 158, 11, 0.15)" : "rgba(99, 102, 241, 0.15)",
                                        color: complaint.status === "Resolved" ? "#10b981" : complaint.status === "In Progress" ? "#f59e0b" : "#6366f1"
                                    }}>
                                        {complaint.status || "Pending"}
                                    </span>
                                    <select
                                        onChange={(e) => handleStatusUpdate(complaint._id, e.target.value)}
                                        defaultValue=""
                                        style={{ padding: "0.5rem 1rem", borderRadius: "6px", backgroundColor: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text-main)", outline: "none", cursor: "pointer" }}
                                    >
                                        <option value="">Update Status</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default AgentDashboard;