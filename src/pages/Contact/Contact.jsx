import React from 'react';
import ContactForm from '../../components/ContactForm/ContactForm';
import './Contact.css';

const hotlines = [
  { number: '08030827647', formatted: '+234 803 082 7647' },
  { number: '08121588784', formatted: '+234 812 158 8784' },
  { number: '08023153666', formatted: '+234 802 315 3666' },
];

export default function Contact() {
  return (
    <main className="page-top">
      <section className="page-hero">
        <h1>Contact Us</h1>
        <p>We would love to hear from you. Reach out for inquiries, admissions, or support.</p>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">

          {/* Left — Map + Hotlines */}
          <div className="contact-left">
            {/* Address card */}
            <div className="contact-info-card">
              <h3>Our Location</h3>
              <address>
                KM 2½, Ikorodu-Itokin Road, Opp. Sawmill,<br />
                Itamaga, Ikorodu, Lagos State, Nigeria
              </address>
            </div>

            {/* Map embed */}
            <div className="map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.129061462518!2d3.5265484744810998!3d6.630888421907162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103beec30fd66e65%3A0xe35d680750a9414!2sTIO%20College!5e0!3m2!1sen!2sng!4v1773968609395!5m2!1sen!2sng"
                title="TIO College on Google Maps"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Hotlines */}
            <div className="hotlines">
              <h3 className="hotlines-title">Call Us Directly</h3>
              <div className="hotlines-list">
                {hotlines.map((h, i) => (
                  <a href={`tel:${h.number}`} key={i} className="hotline-item">
                    <span className="hotline-icon">📞</span>
                    <span>{h.formatted}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="contact-right">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
