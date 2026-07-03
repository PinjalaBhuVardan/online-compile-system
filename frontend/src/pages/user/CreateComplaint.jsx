import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createComplaint } from "../../services/complaintService";
import '../../styles/global.css';

const COMPLAINT_CATEGORIES = [
    { value: "Electricity", label: "Electricity Issues", icon: "⚡" },
    { value: "Water", label: "Water Supply", icon: "💧" },
    { value: "Road", label: "Road Damages", icon: "🛣️" },
    { value: "Police", label: "Police Department", icon: "👮" },
    { value: "Garbage Collection", label: "Garbage Collection", icon: "🗑️" },
    { value: "Street Light Problems", label: "Street Light Problems", icon: "💡" },
    { value: "Drainage Issues", label: "Drainage Issues", icon: "🕳️" },
    { value: "Internet / Network Problems", label: "Internet / Network Problems", icon: "📶" },
    { value: "Public Transport Issues", label: "Public Transport Issues", icon: "🚌" },
    { value: "Noise Pollution", label: "Noise Pollution", icon: "🔊" },
    { value: "Traffic Congestion", label: "Traffic Congestion", icon: "🚦" },
    { value: "Illegal Construction", label: "Illegal Construction", icon: "🏗️" },
    { value: "Sewage Leakage", label: "Sewage Leakage", icon: "🚱" },
    { value: "Health Department", label: "Health Department", icon: "🏥" },
    { value: "Fire Department", label: "Fire Department", icon: "🚒" },
    { value: "Gas Leakage", label: "Gas Leakage", icon: "💨" },
    { value: "Tree Fallen / Blockage", label: "Tree Fallen / Blockage", icon: "🌳" },
    { value: "Flooding / Rainwater Issues", label: "Flooding / Rainwater Issues", icon: "🌊" },
    { value: "Parking Problems", label: "Parking Problems", icon: "🅿️" },
    { value: "Government Office Delays", label: "Government Office Delays", icon: "⏳" },
    { value: "Cyber Crime Complaints", label: "Cyber Crime Complaints", icon: "💻" },
    { value: "Women Safety Issues", label: "Women Safety Issues", icon: "🛡️" },
    { value: "Animal Control Issues", label: "Animal Control Issues", icon: "🐕" },
    { value: "Pollution Control", label: "Pollution Control", icon: "🍃" },
    { value: "Hospital Service Issues", label: "Hospital Service Issues", icon: "🩺" },
    { value: "School / Education Issues", label: "School / Education Issues", icon: "🏫" },
    { value: "Land & Property Disputes", label: "Land & Property Disputes", icon: "📜" },
    { value: "Passport / ID Issues", label: "Passport / ID Issues", icon: "🛂" },
    { value: "Municipal Corporation Complaints", label: "Municipal Corporation Complaints", icon: "🏛️" }
];

function CreateComplaint() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await createComplaint(formData);
            console.log(data);
            alert("Complaint Submitted Successfully!");
            setFormData({ title: "", description: "", category: "" });
            navigate("/my-complaints");
        } catch (error) {
            console.log(error);
            alert("Failed To Submit Complaint");
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card" style={{ maxWidth: "500px" }}>
                <div className="auth-header">
                    <h2>Lodge a Complaint</h2>
                    <p>Fill up the required details below</p>
                </div>
                
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div className="form-group">
                        <label>Complaint Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Brief title of the issue"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category / Sector</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            {COMPLAINT_CATEGORIES.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.icon} {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Detailed Description</label>
                        <textarea
                            name="description"
                            placeholder="Describe your grievance extensively..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="5"
                            style={{ 
                                width: "100%", padding: "0.75rem 1rem", borderRadius: "8px", 
                                backgroundColor: "var(--input-bg)", border: "1px solid var(--input-border)", 
                                color: "var(--text-main)", fontSize: "1rem", outline: "none", resize: "vertical" 
                            }}
                        />
                    </div>

                    <button type="submit" className="btn-submit" style={{ marginTop: "10px" }}>
                        Submit Complaint
                    </button>
                    
                    <button 
                        type="button" 
                        className="btn-secondary" 
                        onClick={() => navigate("/user-dashboard")}
                        style={{ padding: "0.85rem" }}
                    >
                        Back to Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreateComplaint;