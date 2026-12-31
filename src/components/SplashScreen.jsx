import React from "react";
import logoImg from "../assets/logo.png";

function SplashScreen({ fadingOut }) {
  return (
    <div
      className="splash-screen"
      style={{
        opacity: fadingOut ? 0 : 1,
        pointerEvents: fadingOut ? "none" : "auto",
      }}
    >
      <div className="splash-logo-wrap">
        <img src={logoImg} alt="Rama Seva Charitable Trust Logo" />
      </div>

      <div className="splash-title">Rama Seva Charitable Trust</div>

      <div className="splash-quote-hi">सेवा परमो धर्मः • सेवा सर्वोपरि</div>
      <div className="splash-subtitle">
        Seva Parmo Dharmah • Service to Society is Supreme
      </div>

      <div className="splash-loader-bar">
        <div className="splash-loader-fill" />
      </div>
    </div>
  );
}

export default SplashScreen;
