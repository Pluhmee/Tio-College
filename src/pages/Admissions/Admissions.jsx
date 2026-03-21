import React from 'react';
import StatsCounter from '../../components/StatsCounter/StatsCounter';
import './Admissions.css';

const reasons = [
  {
    icon: '🎓',
    title: 'Academic Excellence',
    desc: 'Our curriculum combines strong foundational learning with modern teaching strategies that encourage creativity and critical thinking.',
  },
  {
    icon: '👩‍🏫',
    title: 'Dedicated Teachers',
    desc: 'Our teachers are passionate educators who mentor students to achieve their academic and personal goals.',
  },
  {
    icon: '🌱',
    title: 'Holistic Development',
    desc: 'Students participate in sports, debates, science competitions, and leadership programs that build confidence and teamwork.',
  },
];

const steps = [
  { num: '01', text: 'Complete the online admission application form.' },
  { num: '02', text: 'Submit required documents and student information.' },
  { num: '03', text: 'Attend the entrance assessment or interview.' },
  { num: '04', text: 'Receive admission confirmation and begin classes.' },
];

const requirements = [
  {
    level: 'Primary School Applicants',
    icon: '📘',
    items: [
      'Birth certificate',
      'Passport photograph',
      'Previous school report',
      'Completed application form',
    ],
  },
  {
    level: 'Secondary School Applicants',
    icon: '📗',
    items: [
      'Academic records / report card',
      'Transfer certificate',
      'Passport photograph',
      'Successful completion of the entrance examination',
    ],
  },
];

export default function Admissions() {
  return (
    <main className="page-top">
      {/* Hero */}
      <section className="page-hero">
        <h1>Admissions at TIO College</h1>
        <p>
          At TIO College we believe every child deserves an environment where curiosity grows,
          confidence develops, and excellence becomes a habit. Join a community committed to
          academic success and character development.
        </p>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* Why Choose */}
      <section className="admissions-section">
        <div className="container">
          <span className="section-label">Why TIO?</span>
          <h2 className="section-title">Why Choose TIO College?</h2>
          <div className="reasons-grid">
            {reasons.map((r, i) => (
              <div className="reason-card" key={i}>
                <div className="reason-icon">{r.icon}</div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="admissions-steps-section">
        <div className="container">
          <span className="section-label">How to Apply</span>
          <h2 className="section-title">Admission Process</h2>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div className="step-card" key={i}>
                <div className="step-number">{s.num}</div>
                <p>{s.text}</p>
                {i < steps.length - 1 && <div className="step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="admissions-section admissions-section--cream">
        <div className="container">
          <span className="section-label">What to Bring</span>
          <h2 className="section-title">Admission Requirements</h2>
          <div className="requirements-grid">
            {requirements.map((r, i) => (
              <div className="requirement-card" key={i}>
                <div className="requirement-icon">{r.icon}</div>
                <h3>{r.level}</h3>
                <ul>
                  {r.items.map((item, j) => (
                    <li key={j}>
                      <span className="req-check">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Apply */}
      <section className="apply-cta">
        <div className="container apply-cta__inner">
          <div className="apply-cta__text">
            <h2>Start Your Application Today</h2>
            <p>
              Take the first step toward an outstanding education. Complete the online application
              form to begin your journey at TIO College.
            </p>
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScKuWh_y6pV5XFPpyC7uvE9g_eOJ3lh85h9Lu_gMqZvZqm6gA/viewform?pli=1"
            target="_blank"
            rel="noreferrer"
            className="apply-cta__btn"
          >
            Click Here to Apply →
          </a>
        </div>
      </section>
    </main>
  );
}
