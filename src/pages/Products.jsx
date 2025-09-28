import React from "react";
import { Link } from "react-router-dom";
import "./Product.css";

const Product = () => {
  return (
    <div className="product-container">
      <h1 className="product-heading">Welcome to the Product Page</h1>
      <p className="product-subheading">
        This page is part of our React Router practice site. 
        You can navigate between pages, try nested routes, and test routing features here.
      </p>

      
    </div>
  );
};

export default Product;
