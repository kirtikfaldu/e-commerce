import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🆕
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./StoreAccess.css";
import shopifyLogo from "../../../assets/Image/shopify.png";

const StoreAccess = () => {
  const [password, setPassword] = useState("");
  const correctPassword = "mystore123";
  const navigate = useNavigate(); // Use navigate hook
  const handleSubmit = (e) => {
    e.preventDefault();
    // Password check
    if (password === correctPassword) {
      navigate('/store/ProductPage');
    } else {
      alert("Incorrect password. Try again.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-sm" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="text-center mb-3">
          <img src={shopifyLogo} alt="Shopify" style={{ height: "40px", marginBottom: "10px" }} />
          <h5 className="fw-bold">Flacio – Plants Shopify Theme OS 2.0</h5>
          <p className="text-muted mb-3" style={{ fontSize: "14px" }}>
            This store is password protected. Use the password to enter the store.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Enter store password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Enter
        </button>
      </form>
        <p className="text-center mt-3 text-muted" style={{ fontSize: "13px" }}>
          Are you the store owner? <a href="#">Log in here</a>
        </p>
      </div>
    </div>
  );
};

export default StoreAccess;
