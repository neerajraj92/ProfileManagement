
const express = require("express");
const router = express.Router();
const JobSeeker = require("../models/JobSeeker");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.post("/", upload.single("resume"), async (req, res) => {
    const newJobSeeker = new JobSeeker({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        skills: req.body.skills,
        resume: req.file ? req.file.filename : ""
    });

    await newJobSeeker.save();
    res.json({ message: "Job Seeker Profile Created" });
});

module.exports = router;
