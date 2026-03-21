import React, { useState, useEffect, useCallback } from 'react';
import img1 from '../../assets/images/tio-front-building.jpeg';
import img2 from '../../assets/images/campus1.jpeg';
import img3 from '../../assets/images/campus2.jpeg';
import './Carousel.css';

const slides = [
  { src: img1, alt: 'TIO College Front Building' },
  { src: img2, alt: 'TIO College Campus' },
  { src: img3, alt: 'TIO College Students' },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = () => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next, paused]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`carousel__slide ${i === current ? 'carousel__slide--active' : ''}`}
          aria-hidden={i !== current}
        >
          <img src={slide.src} alt={slide.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          <div className="carousel__overlay" />
        </div>
      ))}

      {/* Text overlay */}
      <div className="carousel__text">
        <div className="carousel__text-inner">
          <span className="carousel__eyebrow">Welcome to</span>
          <h1 className="carousel__heading">
            TIO<br/>College
          </h1>
          <p className="carousel__sub">
            <em>Shaping The Future....</em>
          </p>
        </div>
      </div>

      {/* Controls */}
      <button className="carousel__btn carousel__btn--prev" onClick={prev} aria-label="Previous">
        ‹
      </button>
      <button className="carousel__btn carousel__btn--next" onClick={next} aria-label="Next">
        ›
      </button>

      {/* Dots */}
      <div className="carousel__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`carousel__dot ${i === current ? 'carousel__dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
