import React, { useEffect, useState } from "react";
import API from "../api";

const AdminDashboard = () => {
  const [jobs, setJobs] = useState([]);

  // form state
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data.jobs);
  };

  // handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ADD or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      await API.put(`/jobs/${editId}`, formData);
    } else {
      // ADD
      await API.post("/jobs", formData);
    }

    setFormData({
      title: "",
      company: "",
      location: "",
      salary: "",
      experience: "",
    });
    setEditId(null);

    fetchJobs();
  };

  // EDIT button click
  const handleEdit = (job) => {
    setEditId(job._id);
    setFormData(job);
  };

  // DELETE
  const handleDelete = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Job Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-6">
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Job Title" className="border p-2" />
        <input name="company" value={formData.company} onChange={handleChange} placeholder="Company" className="border p-2" />
        <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="border p-2" />
        <input name="salary" value={formData.salary} onChange={handleChange} placeholder="Salary" className="border p-2" />
        <input name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience" className="border p-2" />

        <button className="bg-blue-600 text-white p-2 col-span-2">
          {editId ? "Update Job" : "Add Job"}
        </button>
      </form>

      {/* JOB LIST */}
      {jobs.map((job) => (
        <div key={job._id} className="border p-4 mb-3">
          <h4 className="font-bold">{job.title}</h4>
          <p>{job.company} - {job.location}</p>

          <button
            onClick={() => handleEdit(job)}
            className="bg-yellow-500 text-white px-3 py-1 mr-2"
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(job._id)}
            className="bg-red-500 text-white px-3 py-1"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;
