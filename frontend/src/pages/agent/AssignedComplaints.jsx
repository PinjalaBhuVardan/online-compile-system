import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getComplaints, assignComplaint } from "../../services/complaintService";
import axios from "axios";
import '../../styles/global.css';

function AssignComplaints() {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [agents, setAgents] = useState([]);
    const [selectedAgents, setSelectedAgents] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComplaintsAndAgents();
    }, []);

    const fetchComplaintsAndAgents = async () => {
        setLoading(true);
        try {
            const complaintsData = await getComplaints();
            setComplaints(complaintsData || []);

            const usersResponse = await axios.get("http://localhost:5000/api/users"); 
            const dynamicAgents = usersResponse.data.filter(user => user.role === 'agent');
            
            if (dynamicAgents.length > 0) {
                setAgents(dynamicAgents.map(a => a.name));
            } else {
                setAgents(["Ravi Kumar", "Suresh", "Priya", "Anjali"]);
            }
        } catch (error) {
            console.error("Error syncing master registries:", error);
            setAgents(["Ravi Kumar", "Suresh", "Priya", "Anjali"]);
        } finally {
            setLoading(false);
        }
    };

    const handleAssign = async (id) => {
        const agentName = selectedAgents[id];
        if (!agentName) {
            alert("Select Agent");
            return;
        }
        try {
            await assignComplaint(id, agentName);
            alert("Complaint Assigned");
            fetchComplaintsAndAgents();
        } catch (error) {
            console.error(error);
            alert("Failed to assign agent.");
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
                        <h2 style={{ fontSize: "2.25rem", color: "var(--logo-text)" }}>Assign Public Grievances</h2>
                        <p style={{ color: "var(--text-muted)" }}>Delegate active issues to specialized workspace field agents</p>
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "4rem" }}>Syncing system reports pipeline...</div>
                ) : complaints.length === 0 ? (
                    <div style={{ textAlign: "center", backgroundColor: "var(--bg-section)", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)" }}>
                        <h3>No complaints found in data stream.</h3>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {complaints.map((complaint) => (
                            <div key={complaint._id} style={{ backgroundColor: "var(--bg-section)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "1.5rem 2rem", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "1.5rem" }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                                        <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--logo-text)" }}>{complaint.title}</h3>
                                        <span style={{ 
                                            fontSize: "0.8rem", padding: "0.25rem 0.75rem", borderRadius: "100px", 
                                            backgroundColor: complaint.status === "Resolved" ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                                            color: complaint.status === "Resolved" ? "#10b981" : "#f59e0b", fontWeight: "600" 
                                        }}>
                                            {complaint.status || "Pending"}
                                        </span>
                                    </div>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "0.75rem" }}>{complaint.description}</p>
                                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                        Assigned To: <strong style={{ color: "var(--text-main)" }}>{complaint.assignedTo || "Not Assigned Yet"}</strong>
                                    </div>
                                </div>

                                <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "220px" }}>
                                    <select
                                        value={selectedAgents[complaint._id] || ""}
                                        onChange={(e) => setSelectedAgents({ ...selectedAgents, [complaint._id]: e.target.value })}
                                        style={{
                                            padding: "0.6rem 1rem", borderRadius: "8px", backgroundColor: "var(--input-bg)",
                                            border: "1px solid var(--input-border)", color: "var(--text-main)", outline: "none", width: "100%"
                                        }}
                                    >
                                        <option value="">Select Agent</option>
                                        {agents.map((agent) => (
                                            <option key={agent} value={agent}>{agent}</option>
                                        ))}
                                    </select>
                                    
                                    <button onClick={() => handleAssign(complaint._id)} className="btn-submit" style={{ width: "100%", padding: "0.6rem" }}>
                                        Assign Agent
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default AssignComplaints;