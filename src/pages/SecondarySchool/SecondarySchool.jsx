import React from 'react';
import './Academics.css';

const jssSubjects = [
  'English Language', 'Mathematics', 'Basic Science', 'Basic Technology',
  'Social Studies', 'Civic Education', 'Computer Studies', 'Agricultural Science',
  'Cultural & Creative Arts', 'Business Studies', 'Home Economics',
  'Christian / Islamic Studies', 'Security Education', 'French Language',
  'Physical & Health Education',
];

const streams = [
  {
    name: 'Science Class',
    icon: '🔬',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Agricultural Science', 'Further Mathematics', 'Computer Studies'],
  },
  {
    name: 'Commercial Class',
    icon: '📊',
    subjects: ['Economics', 'Financial Accounting', 'Commerce', 'Business Studies', 'Government'],
  },
  {
    name: 'Arts Class',
    icon: '📖',
    subjects: ['Literature in English', 'Government', 'Christian Religious Studies', 'History', 'Civic Education'],
  },
];

const exams = [
  'Basic Education Certificate Examination (BECE)',
  'West African Senior School Certificate Examination (WAEC)',
  'National Examination Council Examination (NECO)',
];

const programs = [
  { icon: '🎤', text: 'Debate and Quiz Competitions' },
  { icon: '🔭', text: 'Science & Mathematics Competitions' },
  { icon: '🔤', text: 'Spelling Bees' },
  { icon: '💻', text: 'Computer Training' },
  { icon: '🧭', text: 'Career Guidance & Counseling' },
  { icon: '🌟', text: 'Moral & Leadership Training' },
];

export default function SecondarySchool() {
  return (
    <main className="page-top">
      <section className="page-hero">
        <h1>Secondary School Education</h1>
        <p>JSS1 – SS3 · Preparing students for national and global success</p>
      </section>

      <div className="academics-container">
        {/* JSS */}
        <section className="academics-block">
          <h2 className="accent-heading">Junior Secondary School (JSS)</h2>
          <div className="subjects-grid">
            {jssSubjects.map((s, i) => (
              <div className="subject-card" key={i}>{s}</div>
            ))}
          </div>
        </section>

        {/* SSS Streams */}
        <section className="academics-block">
          <h2 className="accent-heading">Senior Secondary School (SSS)</h2>
          <div className="streams-grid">
            {streams.map((stream, i) => (
              <div className="stream-card" key={i}>
                <div className="stream-icon">{stream.icon}</div>
                <h3>{stream.name}</h3>
                <ul>
                  {stream.subjects.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Exams */}
        <section className="academics-block">
          <h2 className="accent-heading">Certification Exams</h2>
          <div className="assess-list">
            {exams.map((e, i) => (
              <div className="assess-item" key={i}>
                <span className="assess-check">✓</span>
                <span>{e}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Other Programs */}
        <section className="academics-block">
          <h2 className="accent-heading">Other Academic Programs</h2>
          <div className="activities-grid">
            {programs.map((p, i) => (
              <div className="activity-card" key={i}>
                <span className="activity-icon">{p.icon}</span>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
