const express = require("express");
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { verifyToken } = require("../middleware/authMiddleware");

// Apply for a job (job seeker only)
router.post("/apply/:jobId", verifyToken, applyForJob);

// Get all applications by job seeker (job seeker only)
router.get("/my", verifyToken, getMyApplications);

// Update application status (recruiter only)
router.put("/:applicationId/status", verifyToken, updateApplicationStatus);

module.exports = router;
