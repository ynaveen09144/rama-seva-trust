import React, { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import Navigation from './components/Navigation';
import MissionVision from './components/MissionVision';
import Management from './components/Management';
import EventsPublic from './components/EventsPublic';
import Gallery from './components/Gallery';
import ContactUs from './components/ContactUs';
import AdminPortal from './components/AdminPortal';
import Footer from './components/Footer';

const defaultEvents = [
  {
    id: 1,
    title: 'Annual Annadaan & Cloth Distribution',
    description:
      'Providing nutritious food and warm clothing to underprivileged families across Kolkata.',
    date: '2025-01-15',
    status: 'Upcoming',
  },
  {
    id: 2,
    title: 'Educational Support Drive',
    description:
      'Distributing books, school bags, and stationery to underprivileged children.',
    date: '2025-02-10',
    status: 'Ongoing',
  },
  {
    id: 3,
    title: 'Community Health Check-up',
    description:
      'Free medical camps and health awareness programs in local communities.',
    date: '2024-12-05',
    status: 'Completed',
  },
];

const defaultAdmins = [
  {
    username: 'admin',
    password: 'admin123',
    name: 'Super Admin',
    role: 'approved',
  },
];

function App() {
  const [activeTab, setActiveTab] = useState('mission');

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('rama_seva_events');
    return saved ? JSON.parse(saved) : defaultEvents;
  });

  useEffect(() => {
    localStorage.setItem('rama_seva_events', JSON.stringify(events));
  }, [events]);

  const [admins, setAdmins] = useState(() => {
    const saved = localStorage.getItem('rama_seva_admins');
    return saved ? JSON.parse(saved) : defaultAdmins;
  });

  useEffect(() => {
    localStorage.setItem('rama_seva_admins', JSON.stringify(admins));
  }, [admins]);

  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem('rama_seva_gallery');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('rama_seva_gallery', JSON.stringify(photos));
    } catch (e) {
      console.warn('Storage quota exceeded for gallery images.');
    }
  }, [photos]);

  const [currentAdmin, setCurrentAdmin] = useState(null);

  return (
    <div className="app">
      <Header />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'mission' && <MissionVision />}
        {activeTab === 'management' && <Management />}
        {activeTab === 'events' && <EventsPublic events={events} />}
        {activeTab === 'gallery' && (
          <Gallery
            photos={photos}
            setPhotos={setPhotos}
            currentAdmin={currentAdmin}
          />
        )}
        {activeTab === 'contact' && <ContactUs />}
        {activeTab === 'admin' && (
          <AdminPortal
            admins={admins}
            setAdmins={setAdmins}
            events={events}
            setEvents={setEvents}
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