import React, { useEffect, useState } from "react";
import API from "../api";

const JobsDashboard = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs"); // backend route
        setJobs(response.data.jobs); // depends on your backend response
      } catch (err) {
        console.log(err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div>
      <h2>Jobs List</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job._id}>{job.title} - {job.company}</li>
        ))}
      </ul>
    </div>
  );
};

export default JobsDashboard;
