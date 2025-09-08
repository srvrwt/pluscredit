import React, { useState } from "react";
import Plus from "../assets/img/plus.svg";
import PasswordEye from "../assets/img/password-eye.svg";

const PasswordInput = ({ label, id, value }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="password-input-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          id={id}
          value={value}
          readOnly
        />
        <button
          type="button"
          className={`toggle-password ${showPassword ? "visible" : ""}`}
          onClick={togglePasswordVisibility}
        >
          <img src={PasswordEye} alt="Toggle password visibility" />
          <span className="hidden-s">/</span>
        </button>
      </div>
    </div>
  );
};

const Profile = () => {
  return (
    <>
      <div className="profile-tabber">
        <div className="steps">
          <span>01.</span>
          <div className="profile-details">
            <p className="bold">Profile Information</p>
            <p className="small">This Information Will Be Displayed publicly</p>
          </div>
        </div>

        <div className="profile_info">
          <p className="bold">Profile Picture</p>
          <div className="profile-pic">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.8455 16.9063C17.7852 17.0108 17.6984 17.0976 17.5938 17.1579C17.4893 17.2183 17.3707 17.25 17.25 17.25H0.749997C0.629375 17.2499 0.510909 17.218 0.406494 17.1576C0.302079 17.0972 0.215391 17.0104 0.155133 16.9059C0.0948759 16.8015 0.063171 16.683 0.0632019 16.5623C0.0632329 16.4417 0.0949987 16.3232 0.15531 16.2188C1.46414 13.956 3.48109 12.3335 5.83492 11.5644C4.67061 10.8713 3.76601 9.8151 3.26005 8.55811C2.75408 7.30111 2.67473 5.91279 3.03416 4.60633C3.3936 3.29987 4.17196 2.14751 5.24971 1.32624C6.32745 0.504958 7.64499 0.0601654 9 0.0601654C10.355 0.0601654 11.6725 0.504958 12.7503 1.32624C13.828 2.14751 14.6064 3.29987 14.9658 4.60633C15.3253 5.91279 15.2459 7.30111 14.7399 8.55811C14.234 9.8151 13.3294 10.8713 12.1651 11.5644C14.5189 12.3335 16.5359 13.956 17.8447 16.2188C17.9052 16.3232 17.9371 16.4417 17.9372 16.5624C17.9374 16.6831 17.9058 16.8017 17.8455 16.9063Z"
                fill="#44444F"
              />
            </svg>
            <span className="add-pic">
              <img src={Plus} alt="Add profile pic" />
            </span>
          </div>

          <form action="">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" value="jhon Due" readOnly />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="text"
                id="email"
                value="John doe@gmail.com"
                readOnly
              />
            </div>
          </form>
        </div>
      </div>

      <div className="profile-tabber">
        <div className="steps">
          <span>02.</span>
          <div className="profile-details">
            <p className="bold">Update Password</p>
            <p className="small">
              Follow the recovery process to change your password
            </p>
          </div>
        </div>

        <div className="profile_info">
          <form action="">
            <PasswordInput
              label="Current Password"
              id="password"
              value="password"
            />
            <PasswordInput
              label="New Password"
              id="newpassword"
              value="pwssword"
            />
            <PasswordInput
              label="Confirm Password"
              id="confirmpassword"
              value="pwssword"
            />

            <div className="form-group">
              <label htmlFor="language">Language</label>
              <div className="password-input-wrapper">
                <select id="language" defaultValue="English">
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                </select>
                <svg
                  className="select-arrow"
                  width="14"
                  height="9"
                  viewBox="0 0 14 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.30005 1L7.30005 7L13.3 1"
                    stroke="white"
                    stroke-width="1.4"
                  />
                </svg>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Profile;
