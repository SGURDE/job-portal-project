// src/pages/jobseeker/JobsDashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { getJobs } from "../../services/jobApi";
import { applyForJob, getMyApplications } from "../../services/applicationApi";
import { useAuth } from "../../context/AuthContext";
import { Search, MapPin, DollarSign, Briefcase, Filter, X } from "lucide-react";
import SkeletonLoader from "../../components/SkeletonLoader";
import toast from "react-hot-toast";

const JobsDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [skillsFilter, setSkillsFilter] = useState("");
  const [applying, setApplying] = useState({});
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchJobs();
    fetchAppliedJobs();
    
    // Check for search params from home page
    if (location.state?.searchParams) {
      const { search, location: loc } = location.state.searchParams;
      if (search) setSearchTerm(search);
      if (loc) setLocationFilter(loc);
    }
  }, []);

  useEffect(() => {
    filterJobs();
  }, [jobs, searchTerm, locationFilter, skillsFilter]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params = {};
      if (locationFilter) params.location = locationFilter;
      if (skillsFilter) params.skills = skillsFilter;
      if (searchTerm) params.search = searchTerm;

      const response = await getJobs(params);
      setJobs(response.data);
    } catch (err) {
      toast.error("Failed to fetch jobs");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAppliedJobs = async () => {
    try {
      const response = await getMyApplications();
      const jobIds = response.data.map((app) => app.job?._id);
      setAppliedJobs(jobIds);
    } catch (err) {
      console.error("Failed to fetch applications");
    }
  };

  const filterJobs = () => {
    let filtered = [...jobs];

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter) {
      filtered = filtered.filter((job) =>
        job.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    setFilteredJobs(filtered);
  };

  const handleApply = async (jobId) => {
    try {
      setApplying({ ...applying, [jobId]: true });
      await applyForJob(jobId);
      toast.success("Application submitted successfully!");
      setAppliedJobs([...appliedJobs, jobId]);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to apply. You may have already applied."
      );
    } finally {
      setApplying({ ...applying, [jobId]: false });
    }
  };

  const handleViewDetails = (jobId) => {
    navigate(`/jobseeker/jobs/${jobId}`);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setLocationFilter("");
    setSkillsFilter("");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Browse Jobs</h1>
          <p className="text-gray-600">Find your perfect opportunity</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-4">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search by job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 py-3 bg-transparent outline-none text-gray-800 placeholder-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-4">
              <MapPin className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="flex-1 py-3 bg-transparent outline-none text-gray-800 placeholder-gray-400"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </button>
              <button
                onClick={fetchJobs}
                className="btn-primary"
              >
                Search
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-gray-200"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., React, Node.js"
                    value={skillsFilter}
                    onChange={(e) => setSkillsFilter(e.target.value)}
                    className="input-field"
                  />
                </div>
                {(searchTerm || locationFilter || skillsFilter) && (
                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      className="px-4 py-3 text-gray-600 hover:text-gray-900 flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        {!loading && (
          <div className="mb-6 text-gray-600">
            Found <span className="font-semibold text-gray-900">{filteredJobs.length}</span> jobs
          </div>
        )}

        {/* Jobs Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonLoader key={i} type="job-card" />
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-16"
          >
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
            <button
              onClick={clearFilters}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, index) => {
              const isApplied = appliedJobs.includes(job._id);
              return (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card group hover:border-blue-200 cursor-pointer"
                  onClick={() => handleViewDetails(job._id)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-lg text-gray-600 font-medium mb-3">
                        {job.company}
                      </p>
                    </div>
                    {isApplied && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        Applied
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="text-sm">{job.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="text-sm">{job.salary}</span>
                    </div>
                  </div>

                  {job.skills && job.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                          +{job.skills.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex gap-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(job._id);
                      }}
                      className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
                    >
                      View Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isApplied) handleApply(job._id);
                      }}
                      disabled={isApplied || applying[job._id]}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                        isApplied
                          ? "bg-green-100 text-green-700 cursor-not-allowed"
                          : "btn-primary"
                      }`}
                    >
                      {applying[job._id]
                        ? "Applying..."
                        : isApplied
                        ? "Applied"
                        : "Apply Now"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsDashboard;
