import React, { useEffect, useRef, useState } from 'react';
import './StatsCounter.css';

const stats = [
  { target: 1000, suffix: '+', label: 'Students Enrolled' },
  { target: 45, suffix: '', label: 'Qualified Teachers' },
  { target: 98, suffix: '%', label: 'Exam Success Rate' },
  { target: 16, suffix: '', label: 'Years of Excellence' },
];

function Counter({ target, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1800;
          const step = Math.ceil(target / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">
        {count.toLocaleString()}<span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Counter key={i} {...s} />
        ))}
      </div>
    </section>
  );
}
