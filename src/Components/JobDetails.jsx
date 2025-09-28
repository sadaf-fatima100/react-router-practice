import React from "react";
import { useLoaderData } from "react-router-dom";
import { getJobById } from "../api/axios"; // axios method import
import "./JobDetails.css"; // external styling

const JobDetails = () => {
  const job = useLoaderData();

  // Manual description (static text)
  const jobDescription = `
    This role offers an exciting opportunity to work on modern web technologies 
    and collaborate with a talented team. As a ${job.title}, you will be responsible 
    for developing, maintaining, and optimizing scalable applications. 
    You will also contribute to innovative projects, improve user experience, 
    and ensure high-quality code standards.
  `;

  const handleApply = () => {
    alert(`You have applied for the position: ${job.title}`);
    // later: API call to submit application
  };

  return (
    <div className="job-details-container">
      <h2 className="job-heading">Job Details</h2>

      <div className="job-card">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company"><b>Company:</b> {job.company}</p>
        <p className="job-location"><b>Location:</b> {job.location}</p>
        <p className="job-salary"><b>Salary:</b> {job.salary}</p>
        
        <div className="job-description">
          <h4>Description:</h4>
          <p>{jobDescription}</p>
        </div>

        <button className="apply-btn" onClick={handleApply}>
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobDetails;

// Loader function
export const JobDetailsLoader = async ({ params }) => {
 
  try {
    const response = await getJobById(params.id); // axios call
    return response.data; // axios me data property hoti hai
  } catch (error) {
    throw new Error("Failed to fetch job details");
  }
};
