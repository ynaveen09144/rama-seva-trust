import React, { useState } from 'react';
import './App.css';

// Use './assets/' since assets folder is INSIDE src/
import logoImg from './assets/logo.png';     // Image 1
import bannerImg from './assets/banner.png'; // Image 2
import venueImg from './assets/venue.png';   // Image 3

function App() {
  const [activeTab, setActiveTab] = useState('mission');

  return (
    <div className="app">
      {/* HEADER SECTION */}
      <header className="header-container">
        <div className="top-bar">
          <div className="logo-box">
            <img src={logoImg} alt="Rama Seva Charitable Trust Logo" />
          </div>
          <div className="banner-box">
            <img src={bannerImg} alt="Rama Seva Charitable Trust Regd. No. 163000518" />
          </div>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="nav-tabs">
        <button
          className={`tab-link ${activeTab === 'mission' ? 'active' : ''}`}
          onClick={() => setActiveTab('mission')}
        >
          Mission & Vision
        </button>
        <button
          className={`tab-link ${activeTab === 'management' ? 'active' : ''}`}
          onClick={() => setActiveTab('management')}
        >
          Management
        </button>
        <button
          className={`tab-link ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </button>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {activeTab === 'mission' && (
          <section>
            <h2 className="section-title">Mission & Vision</h2>
            <div className="card">
              <h3>Our Inspiration: Seva Parmo Dharmah</h3>
              <p>
                Guided by the timeless motto <strong>"Seva Parmo Dharmah • Service to Society is Supreme"</strong>,
                Rama Seva Charitable Trust is dedicated to uplifting underprivileged communities in Kolkata and beyond.
                Like the lotus held in protecting hands, our mission is to nurture lives with compassion, dignity, and selfless service.
              </p>
            </div>
            <div className="card">
              <h3>Our Mission</h3>
              <p>
                To provide essential support in the areas of education, healthcare, disaster relief, and women empowerment,
                ensuring that every individual has access to basic necessities and opportunities to thrive.
              </p>
            </div>
            <div className="card">
              <h3>Our Vision</h3>
              <p>
                To build an equitable, compassionate, and self-reliant society where no one is left behind,
                inspired by the core values of Dharma (righteousness) and Seva (selfless dedication).
              </p>
            </div>
          </section>
        )}

        {activeTab === 'management' && (
          <section>
            <h2 className="section-title">Management & Governance</h2>
            <div className="card">
              <p>
                <strong>Rama Seva Charitable Trust</strong> is a registered non-profit organization
                (<strong>Regd. No. 163000518</strong>) governed by a dedicated board of trustees committed to transparency,
                accountability, and grassroots impact.
              </p>
              <h3 style={{ marginTop: '20px' }}>Our Trustees & Team</h3>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li><strong>President / Managing Trustee:</strong> [Adv. Pramod Shaw]</li>
                <li><strong>Secretary / Trustee:</strong> [Sri Binoy Naha]</li>
                <li><strong>Treasurer / Trustee:</strong> [Dr. Prabhat Srivastava]</li>
              </ul>
            </div>
          </section>
        )}

        {activeTab === 'events' && (
          <section>
            <h2 className="section-title">Our Events & Initiatives</h2>
            <div className="events-grid">
              <div className="event-card">
                <h3>Annual Annadaan & Cloth Distribution</h3>
                <p>Providing nutritious food and warm clothing to underprivileged families across Kolkata.</p>
              </div>
              <div className="event-card">
                <h3>Educational Support Drive</h3>
                <p>Distributing books, school bags, and stationery to underprivileged children.</p>
              </div>
              <div className="event-card">
                <h3>Community Health Check-up</h3>
                <p>Free medical camps and health awareness programs in local communities.</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="venue-card">
          <img src={venueImg} alt="Venue: 2 No. Ravindra Nagar, Link Road, Kolkata - 700060" />
        </div>
        <div className="motto-text">
          <p>सेवा परमो धर्मः • Seva Parmo Dharmah</p>
          <p style={{ fontSize: '0.9rem', marginTop: '8px', opacity: 0.8 }}>
            Rama Seva Charitable Trust | Regd. No. 163000518
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;