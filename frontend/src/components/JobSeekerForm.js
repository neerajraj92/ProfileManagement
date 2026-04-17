
import React, { useState } from "react";
import axios from "axios";

function JobSeekerForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    resume: null
  });

  const handleChange = (e) => {
    if (e.target.name === "resume") {
      setFormData({ ...formData, resume: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    await axios.post("http://localhost:5000/api/jobseeker", data);
    alert("Profile Created!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Job Seeker Profile</h2>
      <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="text" name="phone" placeholder="Phone" onChange={handleChange} required />
      <input type="text" name="skills" placeholder="Skills" onChange={handleChange} required />
      <input type="file" name="resume" onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}

export default JobSeekerForm;
