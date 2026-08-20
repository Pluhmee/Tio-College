import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import './styles/global.css';

// Lazy-loaded pages for code splitting
const Home           = lazy(() => import('./pages/Home/Home'));
const PrimarySchool  = lazy(() => import('./pages/PrimarySchool/PrimarySchool'));
const SecondarySchool = lazy(() => import('./pages/SecondarySchool/SecondarySchool'));
const Gallery        = lazy(() => import('./pages/Gallery/Gallery'));
const Alumni         = lazy(() => import('./pages/Alumni/Alumni'));
const AlumniProfile  = lazy(() => import('./pages/AlumniProfile/AlumniProfile'));
const Admissions     = lazy(() => import('./pages/Admissions/Admissions'));
const Contact        = lazy(() => import('./pages/Contact/Contact'));

function PageLoader() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-body)',
    }}>
      Loading…
    </div>
  );
}

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = window.location;
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/primary-school"    element={<PrimarySchool />} />
          <Route path="/secondary-school"  element={<SecondarySchool />} />
          <Route path="/gallery"           element={<Gallery />} />
          <Route path="/alumni"            element={<Alumni />} />
          <Route path="/alumni/:id"        element={<AlumniProfile />} />
          <Route path="/admissions"        element={<Admissions />} />
          <Route path="/contact"           element={<Contact />} />
          {/* Fallback 404 */}
          <Route path="*" element={
            <main className="page-top" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20, padding: 40 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: 'var(--blue-deep)' }}>404</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: 18 }}>Page not found.</p>
              <a href="/" className="btn-primary">Go Home</a>
            </main>
          } />
        </Routes>
      </Suspense>
      <Footer />
      <Analytics />
    </Router>
  );
}
