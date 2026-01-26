import { useEffect, useState } from "react";
import { updateJob, getJobs } from "../services/jobApi";
import { useParams, useNavigate } from "react-router-dom";

const UpdateJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState({ title: "", company: "", location: "" });

  useEffect(() => {
    const fetchJob = async () => {
      const res = await getJobs();
      const found = res.data.find((j) => j._id === id);
      setJob(found);
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateJob(id, job);
    navigate("/");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-8 shadow rounded">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Job</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" value={job.title} onChange={handleChange} className="w-full border p-2 rounded" />
        <input name="company" value={job.company} onChange={handleChange} className="w-full border p-2 rounded" />
        <input name="location" value={job.location} onChange={handleChange} className="w-full border p-2 rounded" />

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Update Job
        </button>
      </form>
    </div>
  );
};

export default UpdateJob;
