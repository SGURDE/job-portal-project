import { useEffect, useState } from "react";
import { getRecruiterJobs, getApplicants } from "../services/jobApi";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getRecruiterJobs(token).then(res => setJobs(res.data));
  }, []);

  const viewApplicants = async (jobId) => {
    const res = await getApplicants(jobId, token);
    setApplicants(res.data);
  };

  return (
    <>
      <h2>Recruiter Dashboard</h2>

      {jobs.map(job => (
        <div key={job._id}>
          <h4>{job.title}</h4>
          <button onClick={() => viewApplicants(job._id)}>
            View Applicants
          </button>
        </div>
      ))}

      <h3>Applicants</h3>
      {applicants.map(a => (
        <p key={a._id}>{a.applicant.name} - {a.applicant.email}</p>
      ))}
    </>
  );
}
