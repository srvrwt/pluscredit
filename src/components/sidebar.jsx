import React from "react";
import CreditCard from "../assets/img/credit-card.svg";
import Eye from "../assets/img/eye.svg";
import Netflix from "../assets/img/netflix.svg";
import Puma from "../assets/img/puma.svg";
import McD from "../assets/img/mcd.svg";
import Nike from "../assets/img/Nike-Store.svg";

const Sidebar = () => {
  const renderButton = (icon, text) => (
    <a href="/" className="btn-with-icon button">
      {icon && <img src={icon} alt={text} />} {text}
    </a>
  );

  const renderPaymentSection = (title, amount) => (
    <div className="payment-s">
      <p>{title}</p> <p className="bold">{amount}</p>
    </div>
  );

  const renderTransaction = (image, title, date, amount, isPositive) => (
    <div className="details store-s">
      <div className="store-img">
        <img src={image} alt={title} />
      </div>
      <div className="details-content">
        <p className="bold">{title}</p>
        <p>{date}</p>
      </div>
      <p className={`money ${isPositive ? 'green' : 'red'}`}>{amount}</p>
    </div>
  );

  return (
    <div className="siddebar-s">
      <div className="card-details">
        <div className="card-sidebar">
          <div className="details-content">
            <p className="bold">e-Card</p>
            <p className="status">Active</p>
          </div>
          <div className="details-content t-right">
            <p className="bold">$5.234,32</p>
            <p>Virtual Card</p>
          </div>
        </div>
        <img src={CreditCard} alt="Credit Card Pluscredit" />
        <div className="sidebar-card-btns">
          {renderButton(Eye, "View Card Details")}
          {renderButton(null, "View Pin")}
        </div>
        <div className="card-sidebar">
          <div className="details-content d-block">
            <p className="bold">Credit Limit</p>
          </div>
          <div className="details-content">
            <p className="bold">$4428</p>
          </div>
          <div className="details-content">
            <p className="bold">$10,000</p>
          </div>
          <div className="progress">
            <span className="progress-bar" style={{ width: "50%" }}></span>
          </div>
        </div>

        <div className="payment">
          {renderPaymentSection("Minimum Payments", "$10,000")}
          {renderPaymentSection("Debit For The Period", "$1000")}
          {renderPaymentSection("Recommended Period", "$100")}
        </div>
        <div className="card-sidebar">
          <div className="details-content">
            <p className="bold fjord">Transactions</p>
          </div>
          <div className="details-content">
            <a href="/">see all</a>
          </div>
          <div className="transactions">
            {renderTransaction(Netflix, "Netflix Subscription", "oct 17, 3:00 p.m.", "-$100", false)}
            {renderTransaction(Puma, "Cashback Puma", "oct 17, 3:00 p.m.", "+$100", true)}
            {renderTransaction(McD, "McDonald's Billing", "oct 17, 3:00 p.m.", "-$100", false)}
            {renderTransaction(Nike, "Nike Subscription", "oct 17, 3:00 p.m.", "-$100", false)}
            {renderTransaction(Nike, "Nike Subscription", "oct 17, 3:00 p.m.", "-$100", false)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
