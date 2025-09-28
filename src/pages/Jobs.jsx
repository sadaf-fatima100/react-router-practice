import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import { getJobs } from "../api/axios"; // axios method import
import "./Jobs.css"; // styling import ki

const Jobs = () => {
  const jobsData = useLoaderData();

  return (
    <div className="jobs-container">
      {jobsData.map((job) => (
        <Link key={job.id} to={`/jobs/${job.id}`} className="job-card">
          <h4>{job.title}</h4>
          <p>{job.location}</p>
          <span className="salary">💰 {job.salary}</span>
        </Link>
      ))}
    </div>
  );
};

export default Jobs;

export const jobsLoader = async () => {
  try {
    const response = await getJobs();
    return response.data; // axios me data property
  } catch (error) {
    console.error(error);
    return [];
  }
};
