import React, { useState } from "react";

// Icons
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
import Close from "../assets/img/close.svg";

const LinkedApp = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState(null);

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

  const handlePlatformClick = (platform, e) => {
    e.preventDefault();
    setSelectedPlatform(platform);
    setShowPopup(true);
  };

  const Popup = ({ platform, onClose }) => {
    return (
      <div className="popup-overlay">
        <div className="popup-content">
          <p className="bold">
            You're being redirected to <strong>{platform.name}</strong>
          </p>
          <p className="name-logo">
            {platform.name}
            <img src={platform.icon} alt={platform.name} />
          </p>

          <p className="small">
            If you don't wish to wait, <a href="/">click here</a>.
          </p>
          <img
            onClick={onClose}
            src={Close}
            alt="Close"
            className="close-icon"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="linked-apps-wrap">
      <div className="linked-app-header">
        <p className="bols">Linked Apps</p>
        <a href="/">see all</a>
      </div>
      <div className="linked-apps">
        <table border="1" cellSpacing="0" cellPadding="0">
          <tbody>
            <tr>
              {platforms.map((platform, index) => (
                <td key={index}>
                  <div className="platform">
                    <a
                      href="/"
                      onClick={(e) => handlePlatformClick(platform, e)}
                    >
                      <div className="icon">
                        <img src={platform.icon} alt={platform.name} />
                      </div>
                      <p className="bold">{platform.name}</p>
                      <p>
                        Multichain no-code builder of web3 solutions for
                        business
                      </p>
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      {showPopup && (
        <Popup
          platform={selectedPlatform}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default LinkedApp;
