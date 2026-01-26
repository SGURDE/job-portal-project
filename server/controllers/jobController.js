// server/controllers/jobController.js
const Job = require("../models/Job");
const Application = require("../models/Application");

// Get all jobs (with optional search and filter)
exports.getAllJobs = async (req, res) => {
  try {
    const { search, location, skills } = req.query;
    let query = {};

    // Search by title or company
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    // Filter by skills
    if (skills) {
      const skillsArray = skills.split(",").map((s) => s.trim());
      query.skills = { $in: skillsArray };
    }

    const jobs = await Job.find(query)
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching jobs", error: err.message });
  }
};

// Get single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "recruiter",
      "name email"
    );
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Error fetching job", error: err.message });
  }
};

// Create a job (recruiter only)
exports.createJob = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can create jobs",
      });
    }

    const { title, company, location, salary, description, skills } = req.body;

    // Validation
    if (!title || !company || !location || !salary || !description) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      skills: skills ? (Array.isArray(skills) ? skills : skills.split(",").map(s => s.trim())) : [],
      recruiter: req.user.id,
    });

    const populatedJob = await Job.findById(job._id).populate(
      "recruiter",
      "name email"
    );

    res.status(201).json({
      message: "Job created successfully",
      job: populatedJob,
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating job", error: err.message });
  }
};

// Get jobs posted by recruiter
exports.getMyJobs = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can view their jobs",
      });
    }

    const jobs = await Job.find({ recruiter: req.user.id })
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching your jobs",
      error: err.message,
    });
  }
};

// Update a job (recruiter only, own jobs only)
exports.updateJob = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can update jobs",
      });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if job belongs to the recruiter
    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only update your own jobs",
      });
    }

    const { title, company, location, salary, description, skills } = req.body;

    // Update fields
    if (title) job.title = title;
    if (company) job.company = company;
    if (location) job.location = location;
    if (salary) job.salary = salary;
    if (description) job.description = description;
    if (skills) {
      job.skills = Array.isArray(skills)
        ? skills
        : skills.split(",").map((s) => s.trim());
    }

    await job.save();

    const updatedJob = await Job.findById(job._id).populate(
      "recruiter",
      "name email"
    );

    res.json({
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (err) {
    res.status(500).json({ message: "Error updating job", error: err.message });
  }
};

// Delete a job (recruiter only, own jobs only)
exports.deleteJob = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can delete jobs",
      });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if job belongs to the recruiter
    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own jobs",
      });
    }

    // Delete all applications for this job
    await Application.deleteMany({ job: req.params.id });

    // Delete the job
    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting job", error: err.message });
  }
};

// Get applicants for a job (recruiter only)
exports.getJobApplicants = async (req, res) => {
  try {
    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({
        message: "Only recruiters can view applicants",
      });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if job belongs to the recruiter
    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only view applicants for your own jobs",
      });
    }

    const applications = await Application.find({ job: req.params.id })
      .populate("applicant", "name email")
      .populate("job", "title company")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching applicants",
      error: err.message,
    });
  }
};

