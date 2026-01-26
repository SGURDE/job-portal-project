import React, { useState } from "react";
import API from "../services/jobApi";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/jobs", job);
      alert("Job Added Successfully");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Error adding job");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Add Job</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="title" placeholder="Job Title" onChange={handleChange} className="border p-2 w-full" />
        <input name="company" placeholder="Company" onChange={handleChange} className="border p-2 w-full" />
        <input name="location" placeholder="Location" onChange={handleChange} className="border p-2 w-full" />
        <input name="salary" placeholder="Salary" onChange={handleChange} className="border p-2 w-full" />
        <input name="experience" placeholder="Experience" onChange={handleChange} className="border p-2 w-full" />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Job
        </button>
      </form>
    </div>
  );
};

export default AddJob;
