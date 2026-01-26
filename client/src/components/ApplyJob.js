import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/applications", {
      ...form,
      jobId: id
    });

    alert("Application submitted successfully!");
    navigate("/");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Apply for Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Full Name" required
            onChange={handleChange}
            className="w-full border p-3 rounded" />

          <input name="email" placeholder="Email" required
            onChange={handleChange}
            className="w-full border p-3 rounded" />

          <input name="phone" placeholder="Phone" required
            onChange={handleChange}
            className="w-full border p-3 rounded" />

          <textarea name="coverLetter"
            placeholder="Cover Letter"
            onChange={handleChange}
            className="w-full border p-3 rounded h-32" />

          <button className="w-full bg-blue-600 text-white py-3 rounded">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
