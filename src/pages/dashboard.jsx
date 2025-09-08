import React, { useState } from "react";
import LinkedApp from "../components/linked-app";
import Sidebar from "../components/sidebar";
import Profile from "../components/profile";
import BookStore from "../assets/img/Book-Store.svg";
import NikeStore from "../assets/img/Nike-Store.svg";
import Prada from "../assets/img/Prada.svg";
import Card from "../assets/img/card.svg";
import Plus from "../assets/img/plus.svg";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const renderStoreItem = (image, name, discount) => (
    <div className="details store-s">
      <div className="store-img">
        <img src={image} alt={name} />
      </div>
      <div className="details-content">
        <p className="bold">{name}</p>
        <p>{discount}</p>
      </div>
    </div>
  );

  const renderCardItem = (image, title, subtitle, isAddCard = false) => (
    <div className={`details store-s ${isAddCard ? 'card-add' : ''}`}>
      <div className={`store-img ${isAddCard ? '' : 'card-db'}`}>
        <img src={image} alt={title} />
      </div>
      <div className="details-content">
        <p className="bold">{title}</p>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <>
      <div className="dashboard max-width">
        <div className="dash-main">
          <div className="dashboard-tab">
            <button
              className={`btn-with-icon dashboard-nav ${activeTab === "dashboard" ? "active" : ""}`}
              onClick={() => handleTabClick("dashboard")}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.25 8.3125V16.5625C17.25 16.7448 17.1776 16.9197 17.0486 17.0486C16.9197 17.1776 16.7448 17.25 16.5625 17.25H11.75C11.5677 17.25 11.3928 17.1776 11.2639 17.0486C11.1349 16.9197 11.0625 16.7448 11.0625 16.5625V12.0938C11.0625 12.0026 11.0263 11.9152 10.9618 11.8507C10.8974 11.7862 10.8099 11.75 10.7188 11.75H7.28125C7.19008 11.75 7.10265 11.7862 7.03818 11.8507C6.97372 11.9152 6.9375 12.0026 6.9375 12.0938V16.5625C6.9375 16.7448 6.86507 16.9197 6.73614 17.0486C6.6072 17.1776 6.43234 17.25 6.25 17.25H1.4375C1.25516 17.25 1.0803 17.1776 0.951364 17.0486C0.822433 16.9197 0.75 16.7448 0.75 16.5625V8.3125C0.750169 7.9479 0.895145 7.59828 1.15305 7.34055L8.02805 0.46555C8.28588 0.207883 8.63548 0.0631409 9 0.0631409C9.36452 0.0631409 9.71412 0.207883 9.97195 0.46555L16.847 7.34055C17.1049 7.59828 17.2498 7.9479 17.25 8.3125Z" fill="white" />
              </svg>
              Home
            </button>
            <button
              className={`btn-with-icon profile ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => handleTabClick("profile")}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.8455 16.9063C17.7852 17.0108 17.6984 17.0976 17.5938 17.1579C17.4893 17.2183 17.3707 17.25 17.25 17.25H0.749997C0.629375 17.2499 0.510909 17.218 0.406494 17.1576C0.302079 17.0972 0.215391 17.0104 0.155133 16.9059C0.0948759 16.8015 0.063171 16.683 0.0632019 16.5623C0.0632329 16.4417 0.0949987 16.3232 0.15531 16.2188C1.46414 13.956 3.48109 12.3335 5.83492 11.5644C4.67061 10.8713 3.76601 9.8151 3.26005 8.55811C2.75408 7.30111 2.67473 5.91279 3.03416 4.60633C3.3936 3.29987 4.17196 2.14751 5.24971 1.32624C6.32745 0.504958 7.64499 0.0601654 9 0.0601654C10.355 0.0601654 11.6725 0.504958 12.7503 1.32624C13.828 2.14751 14.6064 3.29987 14.9658 4.60633C15.3253 5.91279 15.2459 7.30111 14.7399 8.55811C14.234 9.8151 13.3294 10.8713 12.1651 11.5644C14.5189 12.3335 16.5359 13.956 17.8447 16.2188C17.9052 16.3232 17.9371 16.4417 17.9372 16.5624C17.9374 16.6831 17.9058 16.8017 17.8455 16.9063Z" fill="#44444F" />
              </svg>
              Profile & Accounts
            </button>
          </div>
          <div className="tabs-content">
            <div className={`dashboard-content tab-content ${activeTab === "dashboard" ? "active" : ""}`}>
              <div className="dash-card">
                <div className="card">
                  <p className="bold">Accumulation</p>
                  <div className="details">
                    <div
                      className="progress-circle"
                      style={{
                        background: "conic-gradient(#0047ab 0% 70%, #e0e7f3 70% 100%)",
                      }}
                    >
                      <span>70%</span>
                    </div>
                    <div className="details-content">
                      <p>Required</p>
                      <p className="bold">$10,000</p>
                      <br />
                      <p>Collected</p>
                      <p className="bold">$700</p>
                    </div>
                    <p className="small">Apple iphone 15 pro</p>
                  </div>
                </div>

                <div className="card">
                  <p className="bold">Top Cashbacks</p>
                  <div>
                    {renderStoreItem(BookStore, "Book Store", "get 5% Discount")}
                    {renderStoreItem(NikeStore, "Nike Store", "get 8% Discount On Shopping")}
                    {renderStoreItem(Prada, "Prada", "get 8% Discount On Shopping")}
                  </div>
                </div>

                <div className="card">
                  <p className="bold">Top Cashbacks</p>
                  <div>
                    {renderCardItem(Card, "Virtual Credit Card", "Expires in 36 months")}
                    {renderCardItem(Card, "Virtual Credit Card", "Expires in 36 months")}
                    {renderCardItem(Plus, "Add New Card", "", true)}
                  </div>
                </div>
              </div>
              <LinkedApp />
            </div>
            <div className={`Profile-content tab-content ${activeTab === "profile" ? "active" : ""}`}>
              <Profile />
            </div>
          </div>
        </div>
        <Sidebar />
      </div>
    </>
  );
};

export default Dashboard;
