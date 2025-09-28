import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-heading">Welcome to React Router Practice</h1>
      <p className="home-subheading">
        This is a mini practice website to learn React Router. 
        You can navigate between different pages, practice dynamic routes, loaders, and nested routes.
      </p>

      <div className="home-links">
        <Link to="/about" className="home-btn">Go to About Page</Link>
        <Link to="/jobs" className="home-btn">Go to Jobs Page</Link>
      </div>
    </div>
  );
};

export default Home;
