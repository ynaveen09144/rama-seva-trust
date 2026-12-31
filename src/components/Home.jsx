import React, { useEffect, useState } from "react";

function Home({ events, photos, setActiveTab }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const defaultHomeEvents = [
    {
      id: 1,
      title: "22 Dec 2026 Free Health Check-up Camp – Rajabazar",
      description:
        "Free health check-up camp organized by Rama Seva Charitable Trust in collaboration with S.V.S Marwari Hospital at Rajabazar, Dhar Bagan, Dr. M.N. Chatterjee Lane, Kolkata – 9.",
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
    },
  ];

  const displayEvents =
    events && events.length > 0 ? events : defaultHomeEvents;

  const latestPhotos = photos || [];

  useEffect(() => {
    if (latestPhotos.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % latestPhotos.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [latestPhotos.length]);

  useEffect(() => {
    if (currentSlide >= latestPhotos.length && latestPhotos.length > 0) {
      setCurrentSlide(0);
    }
  }, [latestPhotos.length, currentSlide]);

  const handlePrev = () => {
    if (latestPhotos.length === 0) return;
    setCurrentSlide((prev) =>
      prev === 0 ? latestPhotos.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    if (latestPhotos.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % latestPhotos.length);
  };

  return (
    <section className="home-section">
      <div className="home-hero">
        <div className="home-hero-content">
          <span className="home-badge">Regd. No. 163000518 • Kolkata</span>
          <h1>
            सेवा परमो धर्मः • सेवा सर्वोपरि <br />
            <span>Seva Parmo Dharmah • Service to Society is Supreme</span>
          </h1>
          <p>
            Welcome to <strong>Rama Seva Charitable Trust</strong>. We are
            dedicated to providing <strong>free health check-up camps</strong>,
            preventive medical screenings, medicine distribution, and health
            awareness programs for underprivileged communities across Kolkata.
          </p>
          <div className="home-hero-buttons">
            <button
              className="btn-primary"
              onClick={() => setActiveTab("events")}
            >
              View Health Camps
            </button>
            <button
              className="btn-secondary home-btn-outline"
              onClick={() => setActiveTab("gallery")}
            >
              Camp Photos
            </button>
            <button
              className="btn-secondary home-btn-outline"
              onClick={() => setActiveTab("contact")}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <div className="home-block">
        <div className="home-block-header">
          <h2 className="section-title">Health Camp Gallery Highlights</h2>
          <button
            className="home-link-btn"
            onClick={() => setActiveTab("gallery")}
          >
            View Full Gallery →
          </button>
        </div>

        {latestPhotos.length === 0 ? (
          <div className="card home-empty-gallery">
            <h3>Health Camp Photos Coming Soon</h3>
          </div>
        ) : (
          <div className="home-carousel">
            <div className="carousel-viewport">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {latestPhotos.map((photo) => (
                  <div className="carousel-slide" key={photo.id}>
                    <img src={photo.src} alt={photo.caption} />
                    <div className="carousel-caption">
                      <h4>{photo.caption}</h4>
                      <small>
                        Uploaded by {photo.uploadedBy} • {photo.date}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {latestPhotos.length > 1 && (
              <>
                <button
                  className="carousel-btn carousel-prev"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  className="carousel-btn carousel-next"
                  onClick={handleNext}
                  aria-label="Next photo"
                >
                  ›
                </button>

                <div className="carousel-dots">
                  {latestPhotos.map((photo, index) => (
                    <button
                      key={photo.id}
                      className={`carousel-dot ${
                        index === currentSlide ? "active" : ""
                      }`}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="home-stats-grid">
        <div className="home-stat-card">
          <h3>3,500+</h3>
          <p>Patients Screened in Health Camps</p>
        </div>
        <div className="home-stat-card">
          <h3>25+</h3>
          <p>Free Medical &amp; Health Check-up Camps</p>
        </div>
        <div className="home-stat-card">
          <h3>50+</h3>
          <p>Volunteer Doctors &amp; Medical Staff</p>
        </div>
        <div className="home-stat-card">
          <h3>100%</h3>
          <p>Free Medicines &amp; Diagnostic Support</p>
        </div>
      </div>

      <div className="card home-about-card">
        <h3>Our Health Camp Mission</h3>
        <p>
          <strong>Rama Seva Charitable Trust</strong> organizes free community
          health check-up camps across Kolkata. Our camps provide blood pressure
          and sugar testing, eye check-ups, general physician consultations, and
          free medicine distribution for those who cannot afford regular
          healthcare.
        </p>
      </div>

      <div className="home-block">
        <div className="home-block-header">
          <h2 className="section-title">
            Completed &amp; Upcoming Health Camps
          </h2>
          <button
            className="home-link-btn"
            onClick={() => setActiveTab("events")}
          >
            View All Camps →
          </button>
        </div>

        <div className="events-grid">
          {displayEvents.map((event) => (
            <div className="event-card home-animate-card" key={event.id}>
              <div className="event-header">
                <h3>{event.title}</h3>
                <span
                  className={`status-badge status-${event.status.toLowerCase()}`}
                >
                  {event.status}
                </span>
              </div>
              <p>{event.description}</p>

              {event.date && (
                <p className="event-date">
                  <strong>Date:</strong>{" "}
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              )}

              {event.venue && (
                <p className="event-date">
                  <strong>Venue:</strong> {event.venue}
                </p>
              )}

              {event.partner && (
                <p className="event-date">
                  <strong>In Collaboration With:</strong> {event.partner}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
