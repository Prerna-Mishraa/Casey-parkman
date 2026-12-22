import React, { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="inner-page contact-page">
      <p className="eyebrow">CONNECT WITH PFIN</p>
      <h1>
        Start a <em>conversation.</em>
      </h1>
      <p className="lead inner-lead">
        Tell us about your business and the operational goals you would like to
        discuss.
      </p>

      <div className="contact-layout">
        {sent ? (
          <div className="success">
            Thank you. Your demo inquiry form has been submitted locally.
            Connect a form service or backend to receive real submissions.
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Business name
              <input required placeholder="Your company" />
            </label>
            <label>
              Your name
              <input required placeholder="Full name" />
            </label>
            <label>
              Business email
              <input required type="email" placeholder="name@company.com" />
            </label>
            <label>
              Service
              <select required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Executive Advisory</option>
                <option>Team Briefings</option>
                <option>Playbook Vault</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Operational goals
              <textarea
                rows="5"
                placeholder="Tell us briefly about your requirements..."
              />
            </label>
            <button className="primary" type="submit">
              Submit Inquiry
            </button>
          </form>
        )}

        <aside className="panel panel-dark contact-details">
          <p className="eyebrow">DIRECT CONTACT</p>
          <h2>Reach PFIN Services</h2>

          <div className="contact-item">
            <span className="contact-label">Email</span>
            <a href="mailto:info@pfin-foundation.com">
              info@pfin-foundation.com
            </a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Phone</span>
            <a href="tel:+13073162524">307-316-2524</a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Address</span>
            <address>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2232+Dell+Range+Blvd+Ste+303-1008+Cheyenne%2C+WY+82009"
                target="_blank"
                rel="noopener noreferrer"
              >
                2232 Dell Range Blvd Ste 303-1008
                <br />
                Cheyenne, WY 82009
              </a>
            </address>
          </div>
        </aside>
      </div>
    </main>
  );
}
