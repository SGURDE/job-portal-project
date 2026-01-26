// src/services/jobApi.js
import api from "./api";

// Get all jobs (with optional search/filter)
export const getJobs = (params) => api.get("/jobs", { params });

// Get single job by ID
export const getJobById = (id) => api.get(`/jobs/${id}`);

// Recruiter: Get my jobs
export const getMyJobs = () => api.get("/jobs/my/jobs");

// Recruiter: Create job
export const createJob = (data) => api.post("/jobs", data);

// Recruiter: Update job
export const updateJob = (id, data) => api.put(`/jobs/${id}`, data);

// Recruiter: Delete job
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// Recruiter: Get applicants for a job
export const getJobApplicants = (id) => api.get(`/jobs/${id}/applicants`);
