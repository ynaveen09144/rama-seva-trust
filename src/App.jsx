import React, { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import MissionVision from "./components/MissionVision";
import Management from "./components/Management";
import EventsPublic from "./components/EventsPublic";
import Gallery from "./components/Gallery";
import ContactUs from "./components/ContactUs";
import AdminPortal from "./components/AdminPortal";
import Footer from "./components/Footer";
import SplashScreen from "./components/SplashScreen";

import galleryPhotos from "./data/galleryPhotos";
import { fetchCentralData, saveCentralData } from "./services/storageService";

const defaultEvents = [
  {
    id: 1,
    title: "22 Dec 2026 Free Health Check-up Camp – Rajabazar",
    description:
      "Free health check-up camp organized by Rama Seva Charitable Trust in collaboration with S.V.S Marwari Hospital.",
    date: "2026-12-22",
    status: "Completed",
    venue: "Rajabazar, Dhar Bagan, Dr. M.N. Chatterjee Lane, Kolkata – 9",
    partner: "S.V.S Marwari Hospital",
  },
  {
    id: 2,
    title: "20 Dec 2026 Free Health Check-up Camp",
    description:
      "Free Eye Screening & Eye Check-up, Free General Health Check-up, Free ECG Test, Consultation with General Physician, Cataract & Vision Care Assistance, and Diabetic Test in collaboration with ASG Eye Hospital.",
    date: "2026-12-20",
    status: "Completed",
    venue:
      "2 No. Ravindra Nagar, Link Road, Kolkata - 700060 (Near Community Center)",
    partner: "ASG Eye Hospital",
    chiefGuest:
      "Hon'ble Indiwar Tripathi (Addl. District Judge, Alipore Judges Court)",
  },
];

const defaultAdmins = [
  {
    username: "admin",
    password: "admin123",
    name: "Super Admin",
    role: "approved",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [showSplash, setShowSplash] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  const [events, setEvents] = useState(defaultEvents);
  const [photos, setPhotos] = useState(galleryPhotos);
  const [currentAdmin, setCurrentAdmin] = useState(null);

  const [admins] = useState(() => {
    const saved = localStorage.getItem("rama_seva_admins");
    return saved ? JSON.parse(saved) : defaultAdmins;
  });

  useEffect(() => {
    const load = async () => {
      try {
        const cloud = await fetchCentralData();
        if (cloud.events.length > 0) setEvents(cloud.events);
        if (cloud.photos.length > 0) setPhotos(cloud.photos);
      } catch (err) {
        console.error("Cloud load failed:", err.message);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadingOut(true), 1600);
    const removeTimer = setTimeout(() => setShowSplash(false), 2100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const saveAllData = async (partialUpdate) => {
    await saveCentralData({
      events: partialUpdate.events ?? events,
      photos: partialUpdate.photos ?? photos,
    });
  };

  return (
    <div className="app">
      {showSplash && <SplashScreen fadingOut={fadingOut} />}

      <Header />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === "home" && (
          <Home events={events} photos={photos} setActiveTab={setActiveTab} />
        )}
        {activeTab === "mission" && <MissionVision />}
        {activeTab === "management" && <Management />}
        {activeTab === "events" && <EventsPublic events={events} />}
        {activeTab === "gallery" && (
          <Gallery
            photos={photos}
            setPhotos={setPhotos}
            currentAdmin={currentAdmin}
            saveAllData={saveAllData}
          />
        )}
        {activeTab === "contact" && <ContactUs />}
        {activeTab === "admin" && (
          <AdminPortal
            admins={admins}
            setAdmins={() => {}}
            events={events}
            setEvents={(updater) => {
              const next =
                typeof updater === "function" ? updater(events) : updater;
              setEvents(next);
              saveAllData({ events: next }).catch((e) =>
                alert(e.message || "Failed to save event centrally"),
              );
            }}
            currentAdmin={currentAdmin}
            setCurrentAdmin={setCurrentAdmin}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
