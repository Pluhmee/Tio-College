import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import alumniData from '../../data/alumniData';
import './AlumniProfile.css';

export default function AlumniProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = alumniData.findIndex((a) => a.id === id);
  const alumni = alumniData[currentIndex];

  if (!alumni) {
    return (
      <main className="page-top">
        <div className="profile-not-found">
          <h2>Profile not found</h2>
          <Link to="/alumni" className="btn-primary">← Back to Alumni</Link>
        </div>
      </main>
    );
  }

  const prev = currentIndex > 0 ? alumniData[currentIndex - 1] : null;
  const next = currentIndex < alumniData.length - 1 ? alumniData[currentIndex + 1] : null;

  return (
    <main className="page-top">
      {/* Back breadcrumb */}
      <div className="profile-breadcrumb">
        <div className="container">
          <Link to="/alumni">← Back to Alumni</Link>
        </div>
      </div>

      <section className="profile-section">
        <div className="container profile-layout">
          {/* Header */}
          <div className="profile-header">
            <div className="profile-avatar">
              <img src={alumni.image} alt={alumni.name} />
            </div>
            <div className="profile-meta">
              <h1>{alumni.name}</h1>
              <p className="profile-role">{alumni.role}</p>
              <div className="profile-tags">
                <span className="profile-tag">🏫 {alumni.school}</span>
                <span className="profile-tag">📚 {alumni.course}</span>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="profile-testimonial">
            <h2>Testimonial</h2>
            {alumni.testimonial.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Navigation */}
          <div className="profile-nav">
            {prev ? (
              <Link to={`/alumni/${prev.id}`} className="profile-nav-btn profile-nav-btn--prev">
                <span>← Previous</span>
                <strong>{prev.name}</strong>
              </Link>
            ) : <div />}

            {next ? (
              <Link to={`/alumni/${next.id}`} className="profile-nav-btn profile-nav-btn--next">
                <span>Next →</span>
                <strong>{next.name}</strong>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </main>
  );
}
