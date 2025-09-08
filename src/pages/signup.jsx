import React, { useState } from "react";
import SignupBanner from "../assets/img/signup-banner.webp";
import LoginLogo from "../assets/img/login-logo.svg";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevData => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    console.log("Signing up with", formData);
    setError("");
  };

  const renderInput = (id, label, type = "text") => (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <input
        type={type}
        id={id}
        value={formData[id]}
        onChange={handleChange}
        required
      />
    </div>
  );

  return (
    <div className="login-container max-width">
      <div className="login-form-wrap">
        <div className="logo">
          <img src={LoginLogo} alt="Pluscredit Logo" />
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <h1 className="main-heading">Sign Up</h1>
          <p className="main-subheading">
            Create a free account to uncover the extensive opportunities at Pluscredit
          </p>
 
          {renderInput("name", "Your Name")}
          {renderInput("email", "Email", "email")}
          {renderInput("password", "Password", "password")}
          {renderInput("confirmPassword", "Confirm Password", "password")}

          {error && <p className="error-message">{error}</p>}

          <div className="form-group f-pass">
            <div className="rem-me">
              <input type="checkbox" id="remember-me" />
              <label htmlFor="remember-me">
                I agree to the Terms & Conditions Of PlusCredit
              </label>
            </div>
            <a href="/" className="forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-button primary">
            Sign Up
          </button>

          <p className="dont-account">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
      <div className="login-banner">
        <div className="banner-heading">
          <h3>Welcome onboard</h3>
          <p>Please sign up to your plus credit account</p>
        </div>
        <img src={SignupBanner} alt="Signup Banner" />
      </div>
    </div>
  );
};

export default Signup;
