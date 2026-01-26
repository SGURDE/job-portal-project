const express = require("express");
const router = express.Router();

const {
  getAllJobs,
  getJobById,
  createJob,
  getMyJobs,
  updateJob,
  deleteJob,
  getJobApplicants,
} = require("../controllers/jobController");

const { verifyToken } = require("../middleware/authMiddleware");

/**
 * =========================
 * PUBLIC ROUTES
 * =========================
 */

// Get all jobs (public, search & filter)
router.get("/", getAllJobs);

// Get jobs posted by logged-in recruiter
// ⚠️ MUST be before "/:id"
router.get("/my/jobs", verifyToken, getMyJobs);

/**
 * =========================
 * PROTECTED ROUTES (RECRUITER)
 * =========================
 */

// Create a new job
router.post("/", verifyToken, createJob);

// Get applicants for a job
// ⚠️ MUST be before "/:id"
router.get("/:id/applicants", verifyToken, getJobApplicants);

// Update a job (only own job)
router.put("/:id", verifyToken, updateJob);

// Delete a job (only own job)
router.delete("/:id", verifyToken, deleteJob);

/**
 * =========================
 * DYNAMIC ROUTES (LAST)
 * =========================
 */

// Get single job by ID (public)
router.get("/:id", getJobById);

module.exports = router;
