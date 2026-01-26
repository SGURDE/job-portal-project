// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import JobsDashboard from "./pages/jobseeker/JobsDashboard";
import JobDetails from "./pages/jobseeker/JobDetails";
import MyApplications from "./pages/jobseeker/MyApplications";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/recruiter/dashboard"
            element={
              <ProtectedRoute requiredRole="RECRUITER">
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobseeker/jobs"
            element={
              <ProtectedRoute requiredRole="JOB_SEEKER">
                <JobsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobseeker/jobs/:id"
            element={
              <ProtectedRoute requiredRole="JOB_SEEKER">
                <JobDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobseeker/applications"
            element={
              <ProtectedRoute requiredRole="JOB_SEEKER">
                <MyApplications />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
