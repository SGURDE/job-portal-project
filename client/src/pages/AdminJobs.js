import React, { useEffect, useState } from "react";
import API from "../api";

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data.jobs);
  };

  // ADD
  const addJob = async () => {
    await API.post("/jobs", {
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "8–12 LPA",
      experience: "2–5 Years"
    });
    fetchJobs();
  };

  // UPDATE
  const updateJob = async (id) => {
    await API.put(`/jobs/${id}`, {
      salary: "12–15 LPA"
    });
    fetchJobs();
  };

  // DELETE
  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div>
      <h2>Admin Job Panel</h2>
      <button onClick={addJob}>Add Job</button>

      {jobs.map((job) => (
        <div key={job._id}>
          <h4>{job.title}</h4>
          <p>{job.company}</p>

          <button onClick={() => updateJob(job._id)}>Update</button>
          <button onClick={() => deleteJob(job._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AdminJobs;
