const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply for a job (job seeker only)
exports.applyForJob = async (req, res) => {
  try {
    if (req.user.role !== "JOB_SEEKER") {
      return res.status(403).json({
        message: "Only job seekers can apply for jobs",
      });
    }

    const { jobId } = req.params;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      status: "PENDING",
    });

    const populatedApplication = await Application.findById(application._id)
      .populate("job", "title company location salary")
      .populate("applicant", "name email");

    res.status(201).json({
      message: "Application submitted successfully",
      application: populatedApplication,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }
    res.status(500).json({
      message: "Error applying for job",
      error: error.message,
    });
  }
};

// Get all applications by job seeker
exports.getMyApplications = async (req, res) => {
  try {
    if (req.user.role !== "JOB_SEEKER") {
      return res.status(403).json({
        message: "Only job seekers can view their applications",
      });
    }

    const applications = await Application.find({ applicant: req.user.id })
      .populate("job", "title company location salary description skills recruiter")
      .populate("job.recruiter", "name email")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching applications",
      error: error.message,
    });
  }
};

// Update application status (recruiter only)
exports.updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can update application status",
      });
    }

    const { applicationId } = req.params;
    const { status } = req.body;

    if (!["PENDING", "ACCEPTED", "REJECTED"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status. Must be PENDING, ACCEPTED, or REJECTED",
      });
    }

    const application = await Application.findById(applicationId)
      .populate("job", "recruiter");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Check if job belongs to the recruiter
    if (application.job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only update applications for your own jobs",
      });
    }

    application.status = status;
    await application.save();

    const updatedApplication = await Application.findById(applicationId)
      .populate("job", "title company")
      .populate("applicant", "name email");

    res.json({
      message: "Application status updated successfully",
      application: updatedApplication,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating application status",
      error: error.message,
    });
  }
};
