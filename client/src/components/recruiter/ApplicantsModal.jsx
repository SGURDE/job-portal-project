// src/components/recruiter/ApplicantsModal.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { updateApplicationStatus } from "../../services/applicationApi";
import { X, User, Mail, CheckCircle, XCircle, Clock, Calendar } from "lucide-react";
import toast from "react-hot-toast";

const ApplicantsModal = ({ job, applicants, onClose }) => {
  const [loading, setLoading] = useState({});

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      setLoading({ ...loading, [applicationId]: true });
      await updateApplicationStatus(applicationId, status);
      toast.success(`Application ${status.toLowerCase()} successfully`);
      // Refresh the page or update state
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      toast.error("Failed to update application status");
    } finally {
      setLoading({ ...loading, [applicationId]: false });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "ACCEPTED":
        return "bg-green-100 text-green-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Applicants for {job.title}
              </h2>
              <p className="text-gray-600">{job.company}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-6">

            {applicants.length === 0 ? (
              <div className="text-center py-16">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No applicants yet for this job.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {applicants.map((application, index) => (
                  <motion.div
                    key={application._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border border-gray-200 rounded-xl p-5 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                          {application.applicant?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {application.applicant?.name}
                          </h3>
                          <div className="flex items-center text-gray-600 mb-2">
                            <Mail className="w-4 h-4 mr-2" />
                            <span className="text-sm">{application.applicant?.email}</span>
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>Applied: {new Date(application.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`flex items-center space-x-2 px-4 py-2 rounded-xl border ${getStatusColor(
                          application.status
                        )}`}
                      >
                        {application.status === "ACCEPTED" && (
                          <CheckCircle className="w-4 h-4" />
                        )}
                        {application.status === "REJECTED" && (
                          <XCircle className="w-4 h-4" />
                        )}
                        {application.status === "PENDING" && (
                          <Clock className="w-4 h-4" />
                        )}
                        <span className="font-semibold text-sm">{application.status}</span>
                      </div>
                    </div>

                    {application.status === "PENDING" && (
                      <div className="flex space-x-2 pt-4 border-t border-gray-100">
                        <button
                          onClick={() =>
                            handleStatusUpdate(application._id, "ACCEPTED")
                          }
                          disabled={loading[application._id]}
                          className="flex-1 flex items-center justify-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl hover:bg-green-100 transition-colors disabled:opacity-50 font-medium"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>{loading[application._id] ? "Updating..." : "Accept"}</span>
                        </button>
                        <button
                          onClick={() =>
                            handleStatusUpdate(application._id, "REJECTED")
                          }
                          disabled={loading[application._id]}
                          className="flex-1 flex items-center justify-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-xl hover:bg-red-100 transition-colors disabled:opacity-50 font-medium"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>{loading[application._id] ? "Updating..." : "Reject"}</span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ApplicantsModal;

