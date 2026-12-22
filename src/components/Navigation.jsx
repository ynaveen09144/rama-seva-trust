import React from "react";

function Navigation({ activeTab, setActiveTab }) {
  return (
    <nav className="nav-tabs">
      <button
        className={`tab-link ${activeTab === "home" ? "active" : ""}`}
        onClick={() => setActiveTab("home")}
      >
        Home
      </button>
      <button
        className={`tab-link ${activeTab === "mission" ? "active" : ""}`}
        onClick={() => setActiveTab("mission")}
      >
        Mission &amp; Vision
      </button>
      <button
        className={`tab-link ${activeTab === "management" ? "active" : ""}`}
        onClick={() => setActiveTab("management")}
      >
        Management
      </button>
      <button
        className={`tab-link ${activeTab === "events" ? "active" : ""}`}
        onClick={() => setActiveTab("events")}
      >
        Events
      </button>
      <button
        className={`tab-link ${activeTab === "gallery" ? "active" : ""}`}
        onClick={() => setActiveTab("gallery")}
      >
        Gallery
      </button>
      <button
        className={`tab-link ${activeTab === "contact" ? "active" : ""}`}
        onClick={() => setActiveTab("contact")}
      >
        Contact Us
      </button>
      <button
        className={`tab-link ${activeTab === "admin" ? "active" : ""}`}
        onClick={() => setActiveTab("admin")}
      >
        Admin
      </button>
    </nav>
  );
}

export default Navigation;
