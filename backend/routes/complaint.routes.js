const express = require("express");

const router = express.Router();

const {

    createComplaint,

    getComplaints,

    assignComplaint,

    updateComplaintStatus

} = require("../controllers/complaint.controller");


// CREATE
router.post(
    "/create",
    createComplaint
);


// GET ALL
router.get(
    "/all",
    getComplaints
);


// ASSIGN
router.put(
    "/assign/:id",
    assignComplaint
);


// UPDATE STATUS
router.put(
    "/status/:id",
    updateComplaintStatus
);


module.exports = router;