import React, { useState } from 'react';
import './GalleryGrid.css';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'academics', label: 'Academics' },
  { key: 'past_sets', label: 'Past Sets' },
];

export default function GalleryGrid({ items }) {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const visible = active === 'all'
    ? items.filter((i) => i.type !== 'caption')
    : items.filter((i) => i.category === active && i.type !== 'caption');

  const openLightbox = (img) => setLightbox(img);
  const closeLightbox = () => setLightbox(null);

  return (
    <>
      {/* Filters */}
      <div className="gallery-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`gallery-filter-btn ${active === f.key ? 'active' : ''}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {visible.map((item, i) => (
          <div
            key={i}
            className="gallery-item"
            onClick={() => openLightbox(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openLightbox(item)}
          >
            <img src={item.src} alt={item.title} loading="lazy" />
            <div className="gallery-overlay">
              <h5>{item.title}</h5>
              <p>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox}>✕</button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="lightbox__caption">
              <h4>{lightbox.title}</h4>
              <p>{lightbox.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
