const express = require("express");

const router = express.Router();

const {
    assignComplaint,
    getAssignedComplaints
} = require("../controllers/assigned.controller");


router.post("/assign", assignComplaint);

router.get("/all", getAssignedComplaints);


module.exports = router;