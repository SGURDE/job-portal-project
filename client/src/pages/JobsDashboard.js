import { useEffect, useState } from "react";
import { getJobs, applyJob } from "../services/jobApi";

export default function JobsDashboard() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getJobs().then(res => setJobs(res.data));
  }, []);

  const apply = async (jobId) => {
    await applyJob(jobId, token);
    alert("Applied successfully");
  };

  return (
    <>
      <h2>Jobs</h2>
      {jobs.map(job => (
        <div key={job._id}>
          <h4>{job.title}</h4>
          <p>{job.company}</p>
          <button onClick={() => apply(job._id)}>Apply</button>
        </div>
      ))}
    </>
  );
}
