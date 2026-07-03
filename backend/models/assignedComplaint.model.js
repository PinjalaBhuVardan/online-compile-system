const mongoose = require("mongoose");

const assignedComplaintSchema = new mongoose.Schema(
{
    complaintId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Complaint",
        required: true
    },

    agentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    status: {
        type: String,
        enum: ["Assigned", "In Progress", "Resolved"],
        default: "Assigned"
    }

},
{
    timestamps: true
}
);

module.exports = mongoose.model(
    "AssignedComplaint",
    assignedComplaintSchema
);