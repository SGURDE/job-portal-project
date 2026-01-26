// src/pages/recruiter/RecruiterDashboard.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getMyJobs, deleteJob, getJobApplicants } from "../../services/jobApi";
import AddJobModal from "../../components/recruiter/AddJobModal";
import EditJobModal from "../../components/recruiter/EditJobModal";
import ApplicantsModal from "../../components/recruiter/ApplicantsModal";
import { 
  Plus, 
  Briefcase, 
  Users, 
  Edit, 
  Trash2, 
  Eye,
  MapPin,
  DollarSign,
  Calendar,
  FileText
} from "lucide-react";
import SkeletonLoader from "../../components/SkeletonLoader";
import toast from "react-hot-toast";

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("jobs");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplicants: 0,
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if (jobs.length > 0) {
      calculateStats();
    }
  }, [jobs]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await getMyJobs();
      setJobs(response.data);
    } catch (err) {
      toast.error("Failed to fetch jobs");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = async () => {
    let totalApplicants = 0;
    for (const job of jobs) {
      try {
        const response = await getJobApplicants(job._id);
        totalApplicants += response.data.length;
      } catch (err) {
        console.error("Failed to fetch applicants for job", job._id);
      }
    }
    setStats({
      totalJobs: jobs.length,
      totalApplicants,
    });
  };

  const handleDelete = async (jobId) => {
    if (window.confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      try {
        await deleteJob(jobId);
        toast.success("Job deleted successfully");
        fetchJobs();
      } catch (err) {
        toast.error("Failed to delete job");
      }
    }
  };

  const handleEdit = (job) => {
    setSelectedJob(job);
    setShowEditModal(true);
  };

  const handleViewApplicants = async (jobId) => {
    try {
      const response = await getJobApplicants(jobId);
      setApplicants(response.data);
      setSelectedJob(jobs.find((j) => j._id === jobId));
      setShowApplicantsModal(true);
    } catch (err) {
      toast.error("Failed to fetch applicants");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden lg:block w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gradient">Dashboard</h2>
          </div>
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab("jobs")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "jobs"
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span>My Jobs</span>
            </button>
            <button
              onClick={() => setActiveTab("stats")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "stats"
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>Statistics</span>
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {activeTab === "jobs" ? "My Jobs" : "Statistics"}
              </h1>
              <p className="text-gray-600">
                {activeTab === "jobs"
                  ? "Manage your job postings"
                  : "View your dashboard statistics"}
              </p>
            </div>
            {activeTab === "jobs" && (
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Post New Job</span>
              </button>
            )}
          </div>

          {/* Stats Cards */}
          {activeTab === "stats" && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1">Total Jobs</p>
                    <p className="text-4xl font-bold text-gray-900">{stats.totalJobs}</p>
                  </div>
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1">Total Applicants</p>
                    <p className="text-4xl font-bold text-gray-900">{stats.totalApplicants}</p>
                  </div>
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Jobs List */}
          {activeTab === "jobs" && (
            <>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <SkeletonLoader key={i} type="card" />
                  ))}
                </div>
              ) : jobs.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="card text-center py-16"
                >
                  <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No jobs posted yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start by posting your first job opening
                  </p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary"
                  >
                    Post Your First Job
                  </button>
                </motion.div>
              ) : (
                <div className="grid gap-6">
                  {jobs.map((job, index) => (
                    <motion.div
                      key={job._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="card group hover:border-blue-200"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            {job.title}
                          </h2>
                          <p className="text-lg text-gray-600 font-medium mb-4">
                            {job.company}
                          </p>

                          <div className="grid md:grid-cols-3 gap-4 mb-4">
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                              <span className="text-sm">{job.location}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                              <span className="text-sm">{job.salary}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                              <span className="text-sm">
                                {new Date(job.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>

                          <p className="text-gray-700 mb-4 line-clamp-2">
                            {job.description}
                          </p>

                          {job.skills && job.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {job.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col space-y-2 ml-4">
                          <button
                            onClick={() => handleViewApplicants(job._id)}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-colors text-sm font-medium"
                          >
                            <Eye className="w-4 h-4" />
                            <span>Applicants</span>
                          </button>
                          <button
                            onClick={() => handleEdit(job)}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors text-sm font-medium"
                          >
                            <Edit className="w-4 h-4" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(job._id)}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-50 text-red-700 rounded-xl hover:bg-red-100 transition-colors text-sm font-medium"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddJobModal
          onClose={() => {
            setShowAddModal(false);
            fetchJobs();
          }}
        />
      )}

      {showEditModal && selectedJob && (
        <EditJobModal
          job={selectedJob}
          onClose={() => {
            setShowEditModal(false);
            setSelectedJob(null);
            fetchJobs();
          }}
        />
      )}

      {showApplicantsModal && selectedJob && (
        <ApplicantsModal
          job={selectedJob}
          applicants={applicants}
          onClose={() => {
            setShowApplicantsModal(false);
            setSelectedJob(null);
            setApplicants([]);
          }}
        />
      )}
    </div>
  );
};

export default RecruiterDashboard;
