
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb://127.0.0.1:27017/profileDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/jobseeker", require("./routes/jobSeekerRoutes"));
app.use("/api/employer", require("./routes/employerRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
