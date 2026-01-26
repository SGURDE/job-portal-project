const User = require("../models/User");
const jwt = require("jsonwebtoken");

// ==============================
// Generate JWT Token
// ==============================
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role, // ✅ INCLUDE ROLE
    },
    process.env.JWT_SECRET || "secret123",
    { expiresIn: "30d" }
  );
};


// ==============================
// REGISTER USER
// ==============================
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    console.log("=== REGISTRATION REQUEST ===");
    console.log("Body received:", { 
      name: name ? "✓" : "✗", 
      email: email ? "✓" : "✗", 
      password: password ? "✓" : "✗", 
      role: role || "✗" 
    });
    console.log("Full body:", JSON.stringify(req.body, null, 2));

    // Basic validation
    if (!name || !email || !password || !role) {
      console.log("❌ Missing required fields");
      return res.status(400).json({
        message: "All fields are required: name, email, password, and role",
      });
    }

    // Role validation - ensure exact match
    const validRoles = ["JOB_SEEKER", "RECRUITER"];
    if (!validRoles.includes(role)) {
      console.log("❌ Invalid role:", role);
      return res.status(400).json({
        message: `Role must be exactly "JOB_SEEKER" or "RECRUITER". Received: ${role}`,
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check existing user
    console.log("Checking for existing user with email:", normalizedEmail);
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      console.log("❌ User already exists");
      return res.status(400).json({
        message: "User with this email already exists",
      });
    }

    // Prepare user data
    const userData = {
      name: name.trim(),
      email: normalizedEmail,
      password: password, // Will be hashed by pre-save hook
      role: role, // Must be exactly "JOB_SEEKER" or "RECRUITER"
    };

    console.log("Creating user with data:", {
      name: userData.name,
      email: userData.email,
      role: userData.role,
      hasPassword: !!userData.password,
    });

    // Create user (password will be hashed by User model pre-save hook)
    const user = await User.create(userData);

    console.log("✅ User created successfully:", {
      id: user._id,
      email: user.email,
      role: user.role,
    });

    // Generate token
    const token = generateToken(user);
    console.log("✅ Token generated");

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("=== REGISTRATION ERROR ===");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
    console.error("Full error:", error);

    // Handle duplicate email error (MongoDB unique index)
    if (error.code === 11000) {
      console.log("❌ Duplicate email (MongoDB unique constraint)");
      return res.status(400).json({
        message: "User with this email already exists",
      });
    }

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      console.log("❌ Mongoose validation error");
      const errors = Object.values(error.errors).map((err) => err.message);
      console.log("Validation errors:", errors);
      return res.status(400).json({
        message: errors.join(". "),
      });
    }

    // Handle CastError
    if (error.name === "CastError") {
      console.log("❌ Cast error - invalid data format");
      return res.status(400).json({
        message: "Invalid data format",
      });
    }

    // Handle other errors
    console.log("❌ Generic server error");
    res.status(500).json({
      message: process.env.NODE_ENV === "development" 
        ? `Server error: ${error.message}` 
        : "Server error during registration. Please try again.",
    });
  }
};

// ==============================
// LOGIN USER
// ==============================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user (include password for comparison)
    const user = await User.findOne({
      email: email.toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate token
    const token = generateToken(user);


    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    res.status(500).json({
      message: "Server error during login",
    });
  }
};

// ==============================
// GET CURRENT USER
// ==============================
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    console.error("GET ME ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
