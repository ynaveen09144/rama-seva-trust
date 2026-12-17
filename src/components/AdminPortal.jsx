import React, { useState } from 'react';

function AdminPortal({
  admins,
  setAdmins,
  events,
  setEvents,
  currentAdmin,
  setCurrentAdmin,
}) {
  const [authMode, setAuthMode] = useState('login');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupMessage, setSignupMessage] = useState('');
  const [signupError, setSignupError] = useState('');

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
    if (found.role === 'pending') {
      setLoginError('Your request is pending approval from an existing admin.');
      return;
    }
    if (found.role === 'rejected') {
      setLoginError('Your admin access request was rejected.');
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

  const handleSignup = (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupMessage('');

    const cleanUser = signupUsername.trim();
    const cleanName = signupName.trim();

    if (!cleanName || !cleanUser || !signupPassword) {
      setSignupError('Please fill in all fields.');
      return;
    }

    const exists = admins.some(
      (a) => a.username.toLowerCase() === cleanUser.toLowerCase()
    );
    if (exists) {
      setSignupError('This username already exists or has a pending request.');
      return;
    }

    const newRequest = {
      username: cleanUser,
      password: signupPassword,
      name: cleanName,
      role: 'pending',
    };

    setAdmins((prev) => [...prev, newRequest]);
    setSignupName('');
    setSignupUsername('');
    setSignupPassword('');
    setSignupMessage(
      'Request submitted! An existing admin must approve your access before you can log in.'
    );
  };

  const handleLogout = () => {
    setCurrentAdmin(null);
    setEditingEventId(null);
  };

  const handleApproveAdmin = (username) => {
    setAdmins((prev) =>
      prev.map((a) =>
        a.username === username ? { ...a, role: 'approved' } : a
      )
    );
  };

  const handleRejectAdmin = (username) => {
    if (window.confirm(`Reject admin request for "${username}"?`)) {
      setAdmins((prev) =>
        prev.map((a) =>
          a.username === username ? { ...a, role: 'rejected' } : a
        )
      );
    }
  };

  const handleDeleteAdmin = (username) => {
    if (username === currentAdmin?.username) {
      alert('You cannot remove your own account while logged in.');
      return;
    }
    if (window.confirm(`Remove admin "${username}"?`)) {
      setAdmins((prev) => prev.filter((a) => a.username !== username));
    }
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

  const pendingAdmins = admins.filter((a) => a.role === 'pending');

  return (
    <section>
      <h2 className="section-title">Admin Portal</h2>

      {!currentAdmin ? (
        <div className="card admin-login-card">
          <div className="auth-toggle">
            <button
              type="button"
              className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
              onClick={() => {
                setAuthMode('login');
                setLoginError('');
                setSignupError('');
                setSignupMessage('');
              }}
            >
              Admin Login
            </button>
            <button
              type="button"
              className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
              onClick={() => {
                setAuthMode('signup');
                setLoginError('');
                setSignupError('');
                setSignupMessage('');
              }}
            >
              Request Admin Access
            </button>
          </div>

          {authMode === 'login' ? (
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
          ) : (
            <form onSubmit={handleSignup} className="admin-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Desired Username</label>
                <input
                  type="text"
                  value={signupUsername}
                  onChange={(e) => setSignupUsername(e.target.value)}
                  placeholder="Choose a username"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                />
              </div>
              {signupError && <p className="error-msg">{signupError}</p>}
              {signupMessage && <p className="success-msg">{signupMessage}</p>}
              <button type="submit" className="btn-primary">
                Submit Access Request
              </button>
            </form>
          )}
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
            <h3>Admin Access Management</h3>
            <p className="helper-text">
              Approve new admin requests or manage existing administrators.
            </p>

            {pendingAdmins.length > 0 ? (
              <div className="admin-events-list">
                <h4 className="sub-heading">
                  Pending Requests ({pendingAdmins.length})
                </h4>
                {pendingAdmins.map((req) => (
                  <div className="admin-event-row" key={req.username}>
                    <div className="admin-event-info">
                      <h4>{req.name}</h4>
                      <p>
                        Username: <strong>{req.username}</strong>
                      </p>
                      <span className="status-badge status-upcoming">Pending</span>
                    </div>
                    <div className="admin-event-controls">
                      <button
                        onClick={() => handleApproveAdmin(req.username)}
                        className="btn-edit"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectAdmin(req.username)}
                        className="btn-danger"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="helper-text" style={{ marginTop: '10px' }}>
                No pending admin requests.
              </p>
            )}

            <hr
              style={{
                margin: '25px 0',
                border: '0',
                borderTop: '1px solid #eee',
              }}
            />

            <h4 className="sub-heading">Current Administrators</h4>
            <div className="admin-events-list">
              {admins
                .filter((a) => a.role === 'approved')
                .map((adm) => (
                  <div className="admin-event-row" key={adm.username}>
                    <div className="admin-event-info">
                      <h4>{adm.name}</h4>
                      <p>
                        Username: <strong>{adm.username}</strong>
                      </p>
                      <span className="status-badge status-ongoing">
                        Approved Admin
                      </span>
                    </div>
                    <div className="admin-event-controls">
                      {adm.username !== currentAdmin.username && (
                        <button
                          onClick={() => handleDeleteAdmin(adm.username)}
                          className="btn-danger"
                        >
                          Remove Access
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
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