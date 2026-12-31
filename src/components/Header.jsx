import React from "react";
import logoImg from "../assets/logo.png";
import bannerImg from "../assets/banner.png";

function Header() {
  return (
    <header className="header-container">
      <div className="top-bar">
        <div className="logo-box">
          <img src={logoImg} alt="Rama Seva Charitable Trust Logo" />
          <div className="logo-motto">
            <span className="logo-motto-hi">
              सेवा परमो धर्मः • सेवा सर्वोपरि
            </span>
            <span className="logo-motto-en">
              Seva Parmo Dharmah • Service to Society is Supreme
            </span>
          </div>
        </div>

        <div className="banner-box">
          <img
            src={bannerImg}
            alt="Rama Seva Charitable Trust Regd. No. 163000518"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
