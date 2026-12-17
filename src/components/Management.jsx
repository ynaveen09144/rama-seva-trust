import React from 'react';

function Management() {
  return (
    <section>
      <h2 className="section-title">Management &amp; Governance</h2>
      <div className="card">
        <p>
          <strong>Rama Seva Charitable Trust</strong> is a registered non-profit
          organization (<strong>Regd. No. 163000518</strong>) governed by a
          dedicated board of trustees committed to transparency, accountability,
          and grassroots impact.
        </p>
        <h3 style={{ marginTop: '20px' }}>Our Trustees &amp; Team</h3>
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li>
            <strong>President / Managing Trustee:</strong> [Adv. Pramod Shaw]
          </li>
          <li>
            <strong>Secretary / Trustee:</strong> [Sri Binoy Naha]
          </li>
          <li>
            <strong>Treasurer / Trustee:</strong> [Dr. Prabhat Srivastava]
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Management;