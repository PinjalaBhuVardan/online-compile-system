import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getComplaints } from "../../services/complaintService";
import '../../styles/global.css';

function MyComplaints() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchHistory() {
            try {
                const currentUser = JSON.parse(localStorage.getItem("user"));
                const data = await getComplaints();
                
                // Fields filter mechanism to safely load target records matching user profiles
                const personalTickets = data.filter(
                    item => item.userId === currentUser?._id || item.email === currentUser?.email
                );
                setComplaints(personalTickets);
            } catch (err) {
                console.error("Error connecting server framework databases:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchHistory();
    }, []);

    return (
        <div className="landing-container" style={{ padding: "3rem 5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
                <div>
                    <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>Your Lodged Tickets</h2>
                    <p style={{ color: "var(--text-muted)" }}>Current operational pipelines of filed reports</p>
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                    <Link to="/user-dashboard" className="btn-secondary" style={{ textDecoration: "none" }}>Dashboard</Link>
                    <Link to="/create-complaint" className="btn-register" style={{ textDecoration: "none" }}>+ File Ticket</Link>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "5rem" }}>Syncing security nodes data pipelines...</div>
            ) : complaints.length === 0 ? (
                <div style={{ textAlign: "center", backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
                    <h3 style={{ marginBottom: "0.5rem" }}>History Panel Clear</h3>
                    <p style={{ color: "var(--text-muted)" }}>You haven't uploaded any data reports or grievances yet on this profile context.</p>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {complaints.map((ticket) => (
                        <div key={ticket._id} style={{ backgroundColor: "var(--bg-section)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "1.5rem 2rem", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "1.5rem" }}>
                            <div>
                                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                                    <h4 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--logo-text)" }}>{ticket.title}</h4>
                                    <span style={{ fontSize: "0.8rem", padding: "0.25rem 0.75rem", borderRadius: "100px", backgroundColor: "var(--badge-bg)", color: "var(--badge-text)", fontWeight: "600" }}>
                                        {ticket.category || "General"}
                                    </span>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "0.75rem" }}>{ticket.description}</p>
                                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                    Assigned Processing Officer: <strong style={{ color: "var(--text-main)" }}>{ticket.agentName || "Under Initial Review"}</strong>
                                </div>
                            </div>
                            <div>
                                <span style={{ 
                                    display: "inline-block", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: "700",
                                    backgroundColor: ticket.status === "Resolved" ? "rgba(16, 185, 129, 0.15)" : ticket.status === "In Progress" ? "rgba(245, 158, 11, 0.15)" : "rgba(99, 102, 241, 0.15)",
                                    color: ticket.status === "Resolved" ? "#10b981" : ticket.status === "In Progress" ? "#f59e0b" : "#6366f1"
                                }}>
                                    {ticket.status || "Pending"}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyComplaints;