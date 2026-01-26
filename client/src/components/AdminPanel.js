import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs").then(res => setJobs(res.data));
    axios.get("http://localhost:5000/api/applications").then(res => setApplications(res.data));
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <h2 className="text-xl font-semibold mb-2">Jobs ({jobs.length})</h2>
      <ul className="mb-6">
        {jobs.map(j => <li key={j._id}>{j.title}</li>)}
      </ul>

      <h2 className="text-xl font-semibold mb-2">Applications ({applications.length})</h2>
      <ul>
        {applications.map(a => (
          <li key={a._id}>
            {a.name} applied for {a.jobId}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
