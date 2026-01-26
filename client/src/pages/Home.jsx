// src/pages/Home.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { Search, Briefcase, Users, TrendingUp, Shield, Zap } from "lucide-react";
import { getJobs } from "../services/jobApi";

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!isAuthenticated() || user?.role !== "JOB_SEEKER") {
      navigate("/register");
      return;
    }

    setIsSearching(true);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (location) params.location = location;
      
      navigate("/jobseeker/jobs", { state: { searchParams: params } });
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="gradient-bg text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-300 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Find Your Dream Job
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-blue-100 mb-12"
            >
              Discover opportunities from top companies across India
            </motion.p>

            {/* Search Bar */}
            <motion.form
              variants={itemVariants}
              onSubmit={handleSearch}
              className="bg-white rounded-2xl p-2 shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto"
            >
              <div className="flex-1 flex items-center px-4">
                <Search className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Job title, skills, or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 py-3 outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
              <div className="flex-1 flex items-center px-4 border-t md:border-t-0 md:border-l border-gray-200">
                <Briefcase className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Location..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="flex-1 py-3 outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50"
              >
                {isSearching ? "Searching..." : "Search"}
              </button>
            </motion.form>

            {/* Quick Actions */}
            {!isAuthenticated() && (
              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Get Started Free
                </Link>
                <Link
                  to="/login"
                  className="bg-blue-500/20 text-white border-2 border-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-500/30 transition-all duration-200"
                >
                  Sign In
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose JobPortal?
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to find your next opportunity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Briefcase className="w-8 h-8" />,
                title: "Thousands of Jobs",
                description: "Browse through thousands of verified job postings from top companies",
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Quick Apply",
                description: "Apply to multiple jobs with just one click. Save time and effort.",
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Career Growth",
                description: "Find opportunities that match your skills and career goals",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Secure Platform",
                description: "Your data is safe with us. We prioritize your privacy and security",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Top Companies",
                description: "Connect with leading companies and startups across industries",
              },
              {
                icon: <Search className="w-8 h-8" />,
                title: "Smart Search",
                description: "Advanced filters to find the perfect job match for you",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center group hover:border-blue-200"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!isAuthenticated() && (
        <div className="py-20 gradient-bg text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Join thousands of job seekers and recruiters on JobPortal
              </p>
              <Link
                to="/register"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200 inline-block"
              >
                Create Free Account
              </Link>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
