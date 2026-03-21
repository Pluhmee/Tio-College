import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setAcademicsOpen(false);
  }, [location]);

  const toggleAcademics = (e) => {
    e.preventDefault();
    setAcademicsOpen((v) => !v);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <img src={logo} alt="TIO College Logo" />
          <span className="navbar__brand">TIO College</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>

          <div className="navbar__dropdown">
            <button className="navbar__dropdown-toggle">
              Academics <span className="caret">▾</span>
            </button>
            <div className="navbar__dropdown-menu">
              <Link to="/primary-school">Primary School</Link>
              <Link to="/secondary-school">Secondary School</Link>
            </div>
          </div>

          <NavLink to="/admissions" className={({ isActive }) => isActive ? 'active' : ''}>Admission Info</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : ''}>Gallery</NavLink>
          <NavLink to="/alumni" className={({ isActive }) => isActive ? 'active' : ''}>Alumni</NavLink>
          <NavLink to="/contact" className="navbar__cta">Contact Us</NavLink>
        </nav>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`navbar__sidebar ${menuOpen ? 'sidebar--open' : ''}`}>
        <button className="sidebar__close" onClick={() => setMenuOpen(false)}>✕</button>

        <nav className="sidebar__links">
          <Link to="/">Home</Link>

          <div className="sidebar__dropdown">
            <button onClick={toggleAcademics} className="sidebar__dropdown-toggle">
              Academics <span className={`caret ${academicsOpen ? 'caret--up' : ''}`}>▾</span>
            </button>
            {academicsOpen && (
              <div className="sidebar__dropdown-menu">
                <Link to="/primary-school">Primary School</Link>
                <Link to="/secondary-school">Secondary School</Link>
              </div>
            )}
          </div>

          <Link to="/admissions">Admission Info</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/alumni">Alumni</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
