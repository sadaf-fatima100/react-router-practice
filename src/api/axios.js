// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

// GET method
export const getJobs = () => api.get("/jobs");

export const getJobById = (id) => api.get(`/jobs/${id}`);

// POST method
// export const createJob = (jobData) => api.post("/jobs", jobData);

// aur baaki methods similarly define kar sakti ho
export default api;
