import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="venue-card">
        <div className="venue-details">
          <h4>HEAD OFFICE</h4>
          <p>
            37 Diamond Harbour Road,
            <br />
            South 24 PGNS, Kolkata - 700038
          </p>
        </div>
      </div>

      <div className="motto-text">
        <p>सेवा परमो धर्मः • सेवा सर्वोपरि</p>
        <p style={{ fontSize: "0.85rem", marginTop: "4px", opacity: 0.9 }}>
          Seva Parmo Dharmah • Service to Society is Supreme
        </p>
        <p style={{ fontSize: "0.8rem", marginTop: "6px", opacity: 0.8 }}>
          Rama Seva Charitable Trust | Regd. No. 163000518 |
          contact@ramasevacharitabletrust.com
        </p>
      </div>
    </footer>
  );
}

export default Footer;
