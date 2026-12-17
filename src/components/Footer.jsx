import React from 'react';
import venueImg from '../assets/venue.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="venue-card">
        <img
          src={venueImg}
          alt="Venue Map Pin"
        />
        <div className="venue-details">
          <h4>VENUE</h4>
          <p>
            2 No. Ravindra Nagar, Link Road,
            <br />
            Kolkata - 700060
          </p>
          <small>(Near Community Center)</small>
        </div>
      </div>

      <div className="motto-text">
        <p>सेवा परमो धर्मः • Seva Parmo Dharmah</p>
        <p style={{ fontSize: '0.85rem', marginTop: '6px', opacity: 0.85 }}>
          Rama Seva Charitable Trust | Regd. No. 163000518
        </p>
      </div>
    </footer>
  );
}

export default Footer;