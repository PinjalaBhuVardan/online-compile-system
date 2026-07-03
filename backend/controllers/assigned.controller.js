const AssignedComplaint = require("../models/assignedComplaint.model");


// ASSIGN COMPLAINT TO AGENT
const assignComplaint = async (req, res) => {

    try {

        const assignedComplaint = new AssignedComplaint(req.body);

        await assignedComplaint.save();

        res.status(201).json({
            message: "Complaint Assigned Successfully",
            assignedComplaint
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET ALL ASSIGNED COMPLAINTS
const getAssignedComplaints = async (req, res) => {

    try {

        const complaints = await AssignedComplaint.find()
        .populate("complaintId")
        .populate("agentId", "name email")
        .populate("assignedBy", "name");

        res.status(200).json(complaints);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {
    assignComplaint,
    getAssignedComplaints
};