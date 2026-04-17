
const mongoose = require("mongoose");

const jobSeekerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    skills: String,
    resume: String
});

module.exports = mongoose.model("JobSeeker", jobSeekerSchema);
