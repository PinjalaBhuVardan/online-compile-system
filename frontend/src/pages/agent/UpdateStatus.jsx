import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getComplaints, updateComplaintStatus } from "../../services/complaintService";
import '../../styles/global.css';

function UpdateStatus() {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem("user")) || { name: "Agent Officer" };

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        setLoading(true);
        try {
            const data = await getComplaints();
            const tracking = data.filter(
                ticket => ticket.assignedTo === user.name || ticket.agentName === user.name
            );
            setComplaints(tracking || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const execStatusUpdate = async (id, val) => {
        if (!val) return;
        try {
            await updateComplaintStatus(id, val);
            alert("Status Updated");
            fetchTickets();
        } catch (error) {
            console.error(error);
            alert("Status change execution failure");
        }
    };

    return (
        <div className="landing-container">
            <header className="navbar-header">
                <div className="logo">Grievance<span>Portal</span></div>
                <div className="nav-right">
                    <Link to="/agent-dashboard" className="btn-login" style={{ textDecoration: 'none' }}>Dashboard</Link>
                </div>
            </header>

            <main style={{ padding: "3rem 5rem" }}>
                <div style={{ marginBottom: "3rem" }}>
                    <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>Lifecycle Management Desk</h2>
                    <p style={{ color: "var(--text-muted)" }}>Instantly transit action logs between production parameters</p>
                </div>

                {loading ? (
                    <div style={{ textTransform: "none", textAlign: "center", color: "var(--text-muted)", padding: "4rem" }}>Syncing records database...</div>
                ) : complaints.length === 0 ? (
                    <div style={{ textAlign: "center", backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
                        <h3>No records found to track.</h3>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {complaints.map((item) => (
                            <div key={item._id} style={{ backgroundColor: "var(--bg-section)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                    <h4 style={{ fontSize: "1.2rem", fontWeight: "700", color: "var(--logo-text)", marginBottom: "0.25rem" }}>{item.title}</h4>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Current Status: <strong style={{ color: "var(--text-main)" }}>{item.status}</strong></p>
                                </div>
                                <div>
                                    <select
                                        onChange={(e) => execStatusUpdate(item._id, e.target.value)}
                                        defaultValue=""
                                        style={{ padding: "0.5rem 1rem", borderRadius: "6px", backgroundColor: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text-main)" }}
                                    >
                                        <option value="">Modify Status</option>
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

export default UpdateStatus;