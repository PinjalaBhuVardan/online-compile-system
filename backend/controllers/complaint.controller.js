const Complaint = require("../models/complaint.model");


const createComplaint = async (req, res) => {

    try {

        const complaint =
            await Complaint.create(req.body);

        res.status(201).json(complaint);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const getComplaints = async (req, res) => {

    try {

        const complaints =
            await Complaint.find();

        res.status(200).json(complaints);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const assignComplaint = async (req, res) => {

    try {

        const { id } = req.params;

        const { agentName } = req.body;


        const updatedComplaint =
            await Complaint.findByIdAndUpdate(

                id,

                {
                    assignedTo: agentName,
                    status: "Assigned"
                },

                {
                    new: true
                }

            );


        res.status(200).json(
            updatedComplaint
        );

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


const updateComplaintStatus =
    async (req, res) => {

        try {

            const { id } = req.params;

            const { status } = req.body;


            const updatedComplaint =
                await Complaint.findByIdAndUpdate(

                    id,

                    {
                        status
                    },

                    {
                        new: true
                    }

                );


            res.status(200).json(
                updatedComplaint
            );

        }

        catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

};


module.exports = {
    createComplaint,
    getComplaints,
    assignComplaint,
    updateComplaintStatus
};