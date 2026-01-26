// src/services/applicationApi.js
import api from "./api";

// Job Seeker: Apply for a job
export const applyForJob = (jobId) => api.post(`/applications/apply/${jobId}`);

// Job Seeker: Get my applications
export const getMyApplications = () => api.get("/applications/my");

// Recruiter: Update application status
export const updateApplicationStatus = (applicationId, status) =>
  api.put(`/applications/${applicationId}/status`, { status });









