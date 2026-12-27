import React from "react";
import logoImg from "../assets/logo.png";
import bannerImg from "../assets/banner.png";

function Header() {
  return (
    <header className="header-container">
      <div className="top-bar">
        <div className="logo-box">
          <img src={logoImg} alt="Rama Seva Charitable Trust Logo" />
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
