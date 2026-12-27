import React, { useState } from "react";

function ContactUs() {
  const [selectedBranch, setSelectedBranch] = useState("head");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const branches = {
    head: {
      name: "Head Office",
      address: "37 Diamond Harbour Road, South 24 PGNS, Kolkata - 700038",
      contactPerson: "Managing Trustee",
      email: "contact@ramasevacharitabletrust.com",
      phone: "+91 9840446514",
    },
    phoolbagan: {
      name: "Phool Bagan Branch Office",
      address: "T43B/2 Narkel Danga Main Road, Phoolbagan, Kolkata - 700054",
      contactPerson: "Branch Coordinator",
      email: "contact@ramasevacharitabletrust.com",
      phone: "+91 9840446514",
    },
  };

  const currentBranch = branches[selectedBranch];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/contact@ramasevacharitabletrust.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New enquiry from Rama Seva website (${currentBranch.name})`,
            Name: `${form.firstName} ${form.lastName}`,
            Email: form.email,
            Mobile: form.mobile,
            Branch: currentBranch.name,
            Message: form.message,
            _template: "table",
            _captcha: "false",
          }),
        },
      );

      const data = await res.json();

      if (data.success === "true" || data.success === true) {
        setSubmitted(true);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          mobile: "",
          message: "",
        });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(
          "Something went wrong. If this is the first submission, please activate the form via the email sent to contact@ramasevacharitabletrust.com.",
        );
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section">
      {/* TOP BANNER SPLIT */}
      <div className="contact-hero">
        <div className="contact-hero-left">
          <span className="contact-eyebrow">— CONTACT US</span>
          <h2>We&apos;d love to hear from you</h2>
          <p>
            Have any question in mind or want to enquire? Please feel free to
            contact us through the form or the following details.
          </p>
        </div>

        <div className="contact-hero-right">
          <h3>Head Office</h3>
          <p>37 Diamond Harbour Road</p>
          <p>South 24 PGNS, Kolkata - 700038</p>

          <h3 style={{ marginTop: "14px" }}>Branch Office</h3>
          <p>T43B/2 Narkel Danga Main Road</p>
          <p>Phoolbagan, Kolkata - 700054</p>

          <h3 style={{ marginTop: "14px" }}>Registered Trust Info</h3>
          <p>Rama Seva Charitable Trust</p>
          <p>Regd. No. 163000518</p>

          <div className="contact-select-box">
            <label>Location / Branch</label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              <option value="head">Head Office – Diamond Harbour Road</option>
              <option value="phoolbagan">Phool Bagan Branch Office</option>
            </select>
            <div className="branch-detail-box">
              <p>
                <strong>{currentBranch.name}</strong> — {currentBranch.address}
              </p>
              <p>
                <strong>Contact Person:</strong> {currentBranch.contactPerson}
              </p>
              <p>
                <strong>E-mail:</strong> {currentBranch.email}
              </p>
              <p>
                <strong>Contact:</strong> {currentBranch.phone}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE FORM + YELLOW CARD */}
      <div className="contact-main">
        <div className="contact-yellow-card">
          <h3>Contact Information</h3>

          <div className="contact-info-item">
            <span className="info-icon">📞</span>
            <span>+91 9840446514</span>
          </div>

          <div className="contact-info-item">
            <span className="info-icon">✉️</span>
            <div>
              <strong>Email Queries</strong>
              <p>contact@ramasevacharitabletrust.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="info-icon">📍</span>
            <span>
              <strong>Head Office:</strong> 37 Diamond Harbour Road, South 24
              PGNS, Kolkata - 700038
            </span>
          </div>

          <div className="contact-info-item">
            <span className="info-icon">📍</span>
            <span>
              <strong>Phool Bagan Branch:</strong> T43B/2 Narkel Danga Main
              Road, Phoolbagan, Kolkata - 700054
            </span>
          </div>

          <div className="contact-info-item">
            <span className="info-icon">🕒</span>
            <span>Mon - Sat: 9:15 AM to 5:15 PM</span>
          </div>

          {/* Social Media Icons */}
          <div className="contact-socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-icon facebook"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="16"
                height="16"
              >
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8v-6.93H7.9V12H10V9.8c0-2.07 1.23-3.22 3.12-3.22.9 0 1.85.16 1.85.16v2.03h-1.04c-1.02 0-1.34.64-1.34 1.29V12h2.28l-.36 2.87h-1.92v6.93c4.56-.93 8-4.96 8-9.8z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/ramasevacharitabletrust?cnvx=Z2FwNGJwdWRjZTdl"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-icon instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="16"
                height="16"
              >
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="social-icon x-twitter"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="15"
                height="15"
              >
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64z" />
              </svg>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="social-icon youtube"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="17"
                height="17"
              >
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-form-wrapper">
          <h3>HAVE A QUESTION OR NEED ASSISTANCE?</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <div className="contact-field">
                <label>First Name*</label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label>Last Name*</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label>Email*</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label>Mobile Number*</label>
                <input
                  type="tel"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label>Write your message...</label>
              <textarea
                name="message"
                rows="3"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <label className="contact-consent">
              <input type="checkbox" defaultChecked />
              <span>
                We&apos;d love to share updates on our work and the impact
                it&apos;s creating. You can opt out anytime by writing to
                contact@ramasevacharitabletrust.com
              </span>
            </label>

            {submitted && (
              <p className="success-msg">
                Thank you! Your message has been sent successfully.
              </p>
            )}

            {error && <p className="error-msg">{error}</p>}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* BOTTOM MAP */}
      <div className="contact-map">
        <iframe
          title="Rama Seva Charitable Trust Location"
          src="https://www.google.com/maps?q=37+Diamond+Harbour+Road,+South+24+PGNS,+Kolkata+700038&output=embed"
          width="100%"
          height="260"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

export default ContactUs;
