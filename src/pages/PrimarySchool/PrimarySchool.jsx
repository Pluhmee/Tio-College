import React from 'react';
import './Academics.css';

const subjects = [
  'English Language', 'Mathematics', 'Basic Science', 'Social Studies',
  'Civic Education', 'Cultural & Creative Arts', 'Physical & Health Education',
  'Computer Studies / ICT', 'Christian Religious Studies', 'Agricultural Science',
  'Home Economics', 'Security Education', 'Local Language',
];

const activities = [
  { icon: '✏️', text: 'Reading and writing skills' },
  { icon: '🔢', text: 'Basic numeracy & problem solving' },
  { icon: '🎨', text: 'Creative arts and drawing' },
  { icon: '⚖️', text: 'Moral and civic education' },
  { icon: '🔬', text: 'Simple science experiments' },
  { icon: '🏃', text: 'Sports and physical activities' },
];

export default function PrimarySchool() {
  return (
    <main className="page-top">
      <section className="page-hero">
        <h1>Primary School Education</h1>
        <p>Basic 1 – Basic 6 · Nurturing young minds from the very beginning</p>
      </section>

      <div className="academics-container">
        {/* Subjects */}
        <section className="academics-block">
          <h2 className="accent-heading">Subjects Offered</h2>
          <div className="subjects-grid">
            {subjects.map((s, i) => (
              <div className="subject-card" key={i}>{s}</div>
            ))}
          </div>
        </section>

        {/* Activities */}
        <section className="academics-block">
          <h2 className="accent-heading">Academic Activities</h2>
          <div className="activities-grid">
            {activities.map((a, i) => (
              <div className="activity-card" key={i}>
                <span className="activity-icon">{a.icon}</span>
                <span>{a.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Assessment */}
        <section className="academics-block">
          <h2 className="accent-heading">Assessment System</h2>
          <div className="assess-list">
            {[
              'Continuous Assessment (Classwork, Tests, Assignments)',
              'Mid-Term Tests',
              'End of Term Examinations',
            ].map((item, i) => (
              <div className="assess-item" key={i}>
                <span className="assess-check">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
