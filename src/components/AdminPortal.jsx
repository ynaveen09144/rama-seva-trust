import React, { useState } from 'react';

function AdminPortal({
  admins,
  setAdmins,
  events,
  setEvents,
  currentAdmin,
  setCurrentAdmin,
}) {
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [editingEventId, setEditingEventId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    status: 'Upcoming',
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    const found = admins.find(
      (a) => a.username.toLowerCase() === loginUsername.trim().toLowerCase()
    );

    if (!found) {
      setLoginError('Admin account not found.');
      return;
    }
    if (found.password !== loginPassword) {
      setLoginError('Incorrect password.');
      return;
    }

    setCurrentAdmin(found);
    setLoginUsername('');
    setLoginPassword('');
  };

  const handleLogout = () => {
    setCurrentAdmin(null);
    setEditingEventId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateOrUpdateEvent = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.date) {
      alert('Please fill in all fields.');
      return;
    }

    if (editingEventId) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingEventId ? { ...ev, ...formData } : ev
        )
      );
      setEditingEventId(null);
    } else {
      const newEvent = { id: Date.now(), ...formData };
      setEvents((prev) => [newEvent, ...prev]);
    }

    setFormData({ title: '', description: '', date: '', status: 'Upcoming' });
  };

  const handleEditClick = (event) => {
    setEditingEventId(event.id);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date || '',
      status: event.status || 'Upcoming',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingEventId(null);
    setFormData({ title: '', description: '', date: '', status: 'Upcoming' });
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: newStatus } : ev))
    );
  };

  return (
    <section>
      <h2 className="section-title">Admin Portal</h2>

      {!currentAdmin ? (
        <div className="card admin-login-card">
          <h3>Admin Login</h3>
          <p className="helper-text">
            Please sign in with your administrator credentials to manage events.
          </p>

          <form onSubmit={handleLogin} className="admin-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            {loginError && <p className="error-msg">{loginError}</p>}
            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>
        </div>
      ) : (
        <div>
          <div className="admin-top-bar">
            <div>
              <h3>Event Management Dashboard</h3>
              <small>
                Logged in as: <strong>{currentAdmin.name}</strong> (
                {currentAdmin.username})
              </small>
            </div>
            <button onClick={handleLogout} className="btn-danger">
              Logout
            </button>
          </div>

          <div className="card">
            <h3>{editingEventId ? 'Update Event' : 'Create New Event'}</h3>
            <form onSubmit={handleCreateOrUpdateEvent} className="admin-form">
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter event title"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter event description"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Event Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingEventId ? 'Save Changes' : 'Add Event'}
                </button>
                {editingEventId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card">
            <h3>Manage Existing Events</h3>
            <div className="admin-events-list">
              {events.map((ev) => (
                <div className="admin-event-row" key={ev.id}>
                  <div className="admin-event-info">
                    <h4>{ev.title}</h4>
                    <p>{ev.description}</p>
                    <small>Date: {ev.date || 'N/A'}</small>
                  </div>
                  <div className="admin-event-controls">
                    <select
                      value={ev.status}
                      onChange={(e) => handleStatusChange(ev.id, e.target.value)}
                      className="status-select"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <button
                      onClick={() => handleEditClick(ev)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(ev.id)}
                      className="btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminPortal;