
const express = require("express");
const router = express.Router();
const Employer = require("../models/Employer");

router.post("/", async (req, res) => {
    const newEmployer = new Employer(req.body);
    await newEmployer.save();
    res.json({ message: "Employer Profile Created" });
});

module.exports = router;
