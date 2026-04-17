
import React, { useState } from "react";
import axios from "axios";

function EmployerForm() {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    contactNumber: "",
    description: "",
    location: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/employer", formData);
    alert("Employer Profile Created!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Employer Profile</h2>
      <input type="text" name="companyName" placeholder="Company Name" onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="text" name="contactNumber" placeholder="Contact Number" onChange={handleChange} required />
      <input type="text" name="description" placeholder="Description" onChange={handleChange} required />
      <input type="text" name="location" placeholder="Location" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default EmployerForm;
