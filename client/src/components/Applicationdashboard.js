import React, { useEffect, useState } from "react";
import API from "../api";

const ApplicationsDashboard = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get("/applications");
        setApplications(response.data.applications);
      } catch (err) {
        console.log(err);
      }
    };
    fetchApplications();
  }, []);

  return (
    <div>
      <h2>Applications List</h2>
      <ul>
        {applications.map((app) => (
          <li key={app._id}>{app.applicantName} - {app.jobTitle}</li>
        ))}
      </ul>
    </div>
  );
};

export default ApplicationsDashboard;
