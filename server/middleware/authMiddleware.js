// server/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // Bearer TOKEN

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }


};
// ✅ ADD THIS
exports.recruiterOnly = (req, res, next) => {
  if (!req.user || req.user.role.toLowerCase() !== "recruiter") {
    return res.status(403).json({
      message: "Only recruiters can create jobs",
    });
  }
  next();
};