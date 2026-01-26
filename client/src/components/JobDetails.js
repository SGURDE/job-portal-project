import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ DEMO JOB DATA (SAFE)
  const job = {
    _id: id,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹8–12 LPA",
    experience: "2–5 Years",
    description:
      "We are looking for a Frontend Developer with strong React.js skills. You will work with designers and backend engineers to build scalable UI.",
    skills: ["React", "JavaScript", "HTML", "CSS", "REST API"],
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-6 border-b pb-6">
          <img
            src={job.logo}
            alt="company"
            className="w-20 h-20 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold">{job.title}</h1>
            <p className="text-gray-600 text-lg">{job.company}</p>
            <p className="text-gray-500">{job.location}</p>
          </div>
        </div>

        {/* Info */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Salary</p>
            <p className="font-semibold text-blue-700">{job.salary}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Experience</p>
            <p className="font-semibold text-green-700">
              {job.experience}
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Job Type</p>
            <p className="font-semibold text-purple-700">Full Time</p>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">Job Description</h2>
          <p className="text-gray-700">{job.description}</p>
        </div>

        {/* Skills */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Skills Required</h2>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gray-100 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Apply */}
        <div className="mt-10 text-right">
          <button
            onClick={() => navigate(`/apply/${job._id}`)}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
