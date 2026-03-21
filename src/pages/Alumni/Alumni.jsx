import React from 'react';
import AlumniCard from '../../components/AlumniCard/AlumniCard';
import alumniData from '../../data/alumniData';
import './Alumni.css';

export default function Alumni() {
  return (
    <main className="page-top">
      <section className="page-hero">
        <h1>Alumni Profiles</h1>
        <p>
          Celebrating the remarkable achievements and inspiring journeys of our esteemed graduates.
        </p>
      </section>

      {/* Intro */}
      <section className="alumni-intro">
        <div className="container">
          <p>
            Welcome to the Alumni Profiles page of Tio college, where we celebrate the remarkable
            achievements and inspiring journeys of our esteemed alumni. Here, you will find a
            collection of thumbnail profile cards showcasing the names, occupations, and graduation
            years of our accomplished graduates. From pioneering entrepreneurs and successful
            professionals to influential thought leaders and community advocates, our alumni have
            made significant contributions in various fields. Explore their inspiring stories and
            accomplishments, and be inspired by their dedication, perseverance, and impact on society.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="alumni-section">
        <div className="container">
          <h2 className="alumni-section-title">Our Alumni</h2>
          <div className="alumni-grid">
            {alumniData.map((alumni) => (
              <AlumniCard
                key={alumni.id}
                id={alumni.id}
                name={alumni.name}
                role={alumni.role}
                image={alumni.image}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
