import React, { useState } from "react";
import LoginBanner from "../assets/img/login-banner.webp";
import LoginLogo from "../assets/img/login-logo.svg";
import Facebook from "../assets/img/facebook.svg";
import Google from "../assets/img/google.svg";
import { Link } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setCredentials(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with", credentials);
  };

  const renderInput = (id, label, type = "text") => (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <input
        type={type}
        id={id}
        value={credentials[id]}
        onChange={handleChange}
        required
      />
    </div>
  );

  const renderSocialButton = (icon, text) => (
    <button className="btn-with-icon">
      <img src={icon} alt={text} /> {text}
    </button>
  );

  return (
    <div className="login-container max-width">
      <div className="login-form-wrap">
        <div className="logo">
          <img src={LoginLogo} alt="Pluscredit Logo" />
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <h1 className="main-heading">Login</h1>
          <p className="main-subheading">
            Welcome back! Enter your credentials to access your account
          </p>
          {renderInput("email", "Email", "email")}
          {renderInput("password", "Password", "password")}
          <div className="form-group f-pass">
            <div className="rem-me">
              <input type="checkbox" id="remember-me" />
              <label htmlFor="remember-me">Remember me</label>
            </div>
            <a href="/" className="forgot-password">
              Forgot Password?
            </a>
          </div>
          <button type="submit" className="login-button primary">
            Login
          </button>
          <div className="or-divider">
            <hr />
            <span> or</span>
          </div>
          <div className="singup-group">
            {renderSocialButton(Google, "Sign Up With Google")}
            {renderSocialButton(Facebook, "Sign Up With Facebook")}
          </div>
          <p className="dont-account">
            Don't have an account? <Link to="/signup">Signup</Link>
          </p>
        </form>
      </div>
      <div className="login-banner">
        <div className="banner-heading">
          <h3>Welcome back!</h3>
          <p>Please sign in to your plus credit account</p>
        </div>
        <img src={LoginBanner} alt="Login Banner" />
      </div>
    </div>
  );
};

export default Login;
