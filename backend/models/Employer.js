
const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema({
    companyName: String,
    email: String,
    contactNumber: String,
    description: String,
    location: String
});

module.exports = mongoose.model("Employer", employerSchema);
