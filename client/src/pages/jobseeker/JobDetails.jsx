// src/pages/jobseeker/JobDetails.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getJobById } from "../../services/jobApi";
import { applyForJob, getMyApplications } from "../../services/applicationApi";
import { MapPin, DollarSign, Briefcase, Building2, Calendar, ArrowLeft, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import SkeletonLoader from "../../components/SkeletonLoader";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  useEffect(() => {
    fetchJob();
    checkApplicationStatus();
  }, [id]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const response = await getJobById(id);
      setJob(response.data);
    } catch (err) {
      toast.error("Failed to fetch job details");
      navigate("/jobseeker/jobs");
    } finally {
      setLoading(false);
    }
  };

  const checkApplicationStatus = async () => {
    try {
      const response = await getMyApplications();
      const applied = response.data.some((app) => app.job?._id === id);
      setIsApplied(applied);
    } catch (err) {
      console.error("Failed to check application status");
    }
  };

  const handleApply = async () => {
    if (!window.confirm("Are you sure you want to apply for this job?")) {
      return;
    }

    try {
      setApplying(true);
      await applyForJob(id);
      toast.success("Application submitted successfully!");
      setIsApplied(true);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to apply. You may have already applied."
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <SkeletonLoader type="card" />
        </div>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/jobseeker/jobs")}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Jobs
        </motion.button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {job.title}
                  </h1>
                  <div className="flex items-center text-xl text-gray-600 mb-4">
                    <Building2 className="w-5 h-5 mr-2" />
                    {job.company}
                  </div>
                </div>
                {isApplied && (
                  <div className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-xl">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-semibold">Applied</span>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2 text-gray-400" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-5 h-5 mr-2 text-gray-400" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                  <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Job Description
              </h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                  {job.description}
                </p>
              </div>
            </motion.div>

            {/* Skills */}
            {job.skills && job.skills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Required Skills
                </h2>
                <div className="flex flex-wrap gap-3">
                  {job.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card sticky top-24"
            >
              <div className="space-y-4">
                <button
                  onClick={handleApply}
                  disabled={isApplied || applying}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                    isApplied
                      ? "bg-green-100 text-green-700 cursor-not-allowed"
                      : "btn-primary"
                  }`}
                >
                  {applying
                    ? "Applying..."
                    : isApplied
                    ? "✓ Applied"
                    : "Apply Now"}
                </button>

                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Posted</span>
                    <span className="font-medium text-gray-900">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Location</span>
                    <span className="font-medium text-gray-900">{job.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Salary</span>
                    <span className="font-medium text-gray-900">{job.salary}</span>
                  </div>
                </div>

                {job.recruiter && (
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600 mb-2">Recruiter</p>
                    <p className="font-medium text-gray-900">
                      {job.recruiter.name}
                    </p>
                    <p className="text-sm text-gray-600">{job.recruiter.email}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;









