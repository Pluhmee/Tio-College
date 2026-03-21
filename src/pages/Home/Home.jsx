import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../../components/Carousel/Carousel';
import StatsCounter from '../../components/StatsCounter/StatsCounter';
import aboutImg from '../../assets/images/about-img.jpeg';
import './Home.css';

const offerings = [
  {
    icon: '🎓',
    title: 'Academic Activities',
    desc: 'TIO college is made up of the junior and senior secondary schools as well as Nursery & primary school.',
  },
  {
    icon: '⚽',
    title: 'School Life',
    desc: 'Our students are involved in a wide range of extracurricular activities without compromising their exceptional academic performance.',
  },
  {
    icon: '🌟',
    title: 'Leadership Training',
    desc: 'We provide an extensive array of leadership opportunities, including involvement in community service for all students.',
  },
];

export default function Home() {
  return (
    <main className="page-top">
      {/* Hero Carousel */}
      <Carousel />

      {/* What We Offer */}
      <section className="section-pad offerings-section">
        <div className="container">
          <div className="offerings-header">
            <span className="section-label">Discover TIO</span>
            <h2 className="section-title">What We Offer</h2>
          </div>
          <div className="offerings-grid">
            {offerings.map((o, i) => (
              <div className="offering-card" key={i}>
                <div className="offering-icon">{o.icon}</div>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* About Section */}
      <section className="section-pad about-section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-label">About Us</span>
              <h2 className="section-title">A Community of Learners</h2>
              <p>
                Welcome to Tio college and Tio Nursery and Primary school, a community of learners
                dedicated to academic excellence and character development. Our School, located in
                Ikorodu Nigeria, offers a comprehensive curriculum designed to equip students with
                the skills and knowledge needed to succeed in an ever-changing world.
              </p>
              <p>
                At Tio college, we strive to create a supportive and inclusive environment where
                students can grow, explore, and reach their full potential. Our dedicated staff and
                faculty are committed to providing a world-class education that prepares students
                for success in their future endeavours.
              </p>
              <div className="about-actions">
                <Link to="/admissions" className="btn-primary">Apply Now</Link>
                <Link to="/contact" className="btn-outline">Contact Us</Link>
              </div>
            </div>
            <div className="about-image-wrap">
              <img src={aboutImg} alt="TIO College campus" loading="lazy" />
              <div className="about-image-badge">
                <span className="badge-number">16+</span>
                <span className="badge-text">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">👁</div>
              <h3>Vision</h3>
              <p>
                To be a leading group of schools that is geared towards shaping the future and
                achieving academic excellence.
              </p>
            </div>
            <div className="mission-divider" />
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Mission</h3>
              <p>
                Tio college is committed to assure learning experiences that will assist our
                students to achieve their greatest potentials to adapt and adjust to a diverse
                and ever changing society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links CTA */}
      <section className="section-pad cta-section">
        <div className="container">
          <div className="cta-grid">
            <Link to="/primary-school" className="cta-card">
              <span className="cta-icon">📚</span>
              <h3>Primary School</h3>
              <p>Basic 1 – Basic 6</p>
              <span className="cta-arrow">→</span>
            </Link>
            <Link to="/secondary-school" className="cta-card">
              <span className="cta-icon">🏫</span>
              <h3>Secondary School</h3>
              <p>JSS1 – SS3</p>
              <span className="cta-arrow">→</span>
            </Link>
            <Link to="/admissions" className="cta-card">
              <span className="cta-icon">📝</span>
              <h3>Admissions</h3>
              <p>Apply for a place today</p>
              <span className="cta-arrow">→</span>
            </Link>
            <Link to="/gallery" className="cta-card">
              <span className="cta-icon">🖼</span>
              <h3>Gallery</h3>
              <p>Life at TIO College</p>
              <span className="cta-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
