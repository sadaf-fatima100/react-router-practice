import React from "react";
import { useRouteError, useNavigate } from "react-router-dom";
import "./Error.css"; // external styling

const Error = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <h1 className="error-title">Oops! Something went wrong 🚨</h1>
      <p className="error-message">
        {error?.statusText || error?.message || "An unexpected error occurred."}
      </p>

      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>
    </div>
  );
};

export default Error;
