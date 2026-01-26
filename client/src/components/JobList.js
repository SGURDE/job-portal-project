
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const demoJobs = [
  {
    _id: "1",
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹8–12 LPA",
    experience: "2–5 Years",
  },
  {
    _id: "2",
    title: "Backend Developer",
    company: "Amazon",
    location: "Hyderabad",
    salary: "₹10–15 LPA",
    experience: "3–6 Years",
  },
  {
    _id: "3",
    title: "Full Stack Developer",
    company: "Microsoft",
    location: "Pune",
    salary: "₹12–18 LPA",
    experience: "4–7 Years",
  },
];

const JobList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredJobs = demoJobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <h1 className="text-4xl font-bold text-center">
          Find Your Dream Job
        </h1>
        <p className="text-center mt-2 text-lg">
          Search jobs from top companies across India
        </p>

        <div className="max-w-3xl mx-auto mt-6 bg-white rounded-lg shadow p-4 flex gap-4">
          <input
            type="text"
            placeholder="Job title or location"
            className="flex-1 border p-3 rounded outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Job List */}
      <div className="max-w-6xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-semibold mb-6">
          Latest Job Openings ({filteredJobs.length})
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold">{job.title}</h3>
              <p className="text-gray-600">{job.company}</p>

              <div className="mt-3 text-sm text-gray-500">
                <p>📍 {job.location}</p>
                <p>💰 {job.salary}</p>
                <p>🧠 {job.experience}</p>
              </div>

              <button
                onClick={() => navigate(`/jobs/${job._id}`)}
                className="mt-4 text-blue-600 font-semibold hover:underline"
              >
                View Details →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobList;
