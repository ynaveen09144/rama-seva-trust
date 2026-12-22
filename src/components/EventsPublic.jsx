import React from "react";

function EventsPublic({ events }) {
  return (
    <section>
      <h2 className="section-title">Our Events &amp; Initiatives</h2>
      <div className="events-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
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
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            )}
            <p className="event-date">
              <strong>Time:</strong> 10:00 AM to 1:00 PM
            </p>
            <p className="event-date">
              <strong>Venue:</strong> 2 No. Ravindra Nagar, Link Road, Kolkata -
              700060 (Near Community Center)
            </p>
            <p className="event-date">
              <strong>Chief Guest:</strong> Hon&apos;ble Indiwar Tripathi (Addl.
              District Judge, Alipore Judges Court)
            </p>
          </div>
        ))}
        {events.length === 0 && <p>No events available at the moment.</p>}
      </div>
    </section>
  );
}

export default EventsPublic;
