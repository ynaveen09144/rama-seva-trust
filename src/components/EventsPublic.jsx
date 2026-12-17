import React from 'react';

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
                <strong>Date:</strong>{' '}
                {new Date(event.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            )}
          </div>
        ))}
        {events.length === 0 && <p>No events available at the moment.</p>}
      </div>
    </section>
  );
}

export default EventsPublic;