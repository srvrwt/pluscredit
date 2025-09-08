import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// Icons
import Logo from "../assets/img/logo.svg";
import Menu from "../assets/img/menu.svg";
import DownArrow from "../assets/img/down-arrow.svg";
import UserProfile from "../assets/img/user-profile.png";
import Shopify from "../assets/img/shopify.svg";
import Ebay from "../assets/img/Ebay.svg";
import Ecwid from "../assets/img/Ecwid.svg";
import BigCommerce from "../assets/img/BigCommerce.svg";
import TheHandlooms from "../assets/img/TheHandlooms.svg";
import SquaredBoutique from "../assets/img/SquaredBoutique.svg";
import Square from "../assets/img/Square.svg";
import Weebly from "../assets/img/Weebly.svg";
import Bigcartel from "../assets/img/Bigcartel.svg";
import InstaOrder from "../assets/img/InstaOrder.svg";
import Practical from "../assets/img/Practical.svg";
import Kajabi from "../assets/img/Kajabi.svg";

const Header = () => {
  const headerPlatformRef = useRef(null);
  const platformMenuRef = useRef(null);
  const navigationRef = useRef(null);
  const navigationMenuRef = useRef(null);

  const togglePlatformMenu = () => {
    headerPlatformRef.current.classList.toggle("show");
    platformMenuRef.current.classList.toggle("active");
  };

  const toggleNavMenu = () => {
    navigationRef.current.classList.toggle("show");
    navigationMenuRef.current.classList.toggle("active");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        headerPlatformRef.current &&
        !headerPlatformRef.current.contains(event.target) &&
        platformMenuRef.current &&
        !platformMenuRef.current.contains(event.target)
      ) {
        headerPlatformRef.current.classList.remove("show");
        platformMenuRef.current.classList.remove("active");
      }

      if (
        navigationRef.current &&
        !navigationRef.current.contains(event.target) &&
        navigationMenuRef.current &&
        !navigationMenuRef.current.contains(event.target)
      ) {
        navigationRef.current.classList.remove("show");
        navigationMenuRef.current.classList.remove("active");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const platforms = [
    { name: "Shopify", icon: Shopify },
    { name: "Ebay", icon: Ebay },
    { name: "Ecwid", icon: Ecwid },
    { name: "Kajabi", icon: Kajabi },
    { name: "Practical", icon: Practical },
    { name: "InstaOrder", icon: InstaOrder },
    { name: "Bigcartel", icon: Bigcartel },
    { name: "BigCommerce", icon: BigCommerce },
    { name: "Weebly", icon: Weebly },
    { name: "Square", icon: Square },
    { name: "Squared Boutique", icon: SquaredBoutique },
    { name: "The Handlooms", icon: TheHandlooms },
  ];

  return (
    <header>
      <div className="header-con max-width">
        <img src={Logo} alt="Pluscredit Logo" />
        <div className="search-box-con">
          <input type="search" className="search-box" placeholder="Search.." />
        </div>

        <div className="login-signup">
          <img
            src={Menu}
            alt="Menu"
            ref={platformMenuRef}
            className="platform-menu"
            onClick={togglePlatformMenu}
          />
          <div className="profile-nav">
            <img
              className="user-profile"
              src={UserProfile}
              alt="User Profile"
            />
            <p className="user">
              <strong>Srv</strong>
              ID: 1234567
            </p>
            <img
              src={DownArrow}
              alt="Down Arrow"
              className="navigation-menu"
              ref={navigationMenuRef}
              onClick={toggleNavMenu}
            />
            <ul ref={navigationRef} className="navigation">
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/signup">Signup</Link>
              </li>
            </ul>
          </div>

          <div ref={headerPlatformRef} className="header-platform">
            {platforms.map((platform, index) => (
              <div className="platform" key={index}>
                <a href="/">
                  <div className="icon">
                    <img src={platform.icon} alt={platform.name} />
                  </div>
                  <p>{platform.name}</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
