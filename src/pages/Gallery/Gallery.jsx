import React from 'react';
import GalleryGrid from '../../components/GalleryGrid/GalleryGrid';

import awards1 from '../../assets/images/awards1.jpg';
import awards2 from '../../assets/images/awards2.jpg';
import awards3 from '../../assets/images/awards3.jpg';
import setPeerless from '../../assets/images/set-peerless.jpg';
import setIndispensable from '../../assets/images/set-indispensable.jpg';
import setExceptional from '../../assets/images/set-exceptional.jpg';
import setDynamic from '../../assets/images/set-dynamic.jpg';
import chemLab from '../../assets/images/chemistry-lab.jpg';
import physicsLab from '../../assets/images/physics-lab.jpg';
import girlChild from '../../assets/images/girl-child.jpg';
import girlChildInt from '../../assets/images/girl-child-int.jpg';
import primarySchool from '../../assets/images/primary-school.jpg';

import './Gallery.css';

const galleryItems = [
  { src: awards1,        title: 'Academic Awards',                    subtitle: 'December 2025',                          category: 'academics' },
  { src: awards2,        title: 'Academic Awards',                    subtitle: 'December 2025',                          category: 'academics' },
  { src: awards3,        title: 'Academic Awards',                    subtitle: 'December 2025',                          category: 'academics' },
  { src: chemLab,        title: 'Chemistry Lab',                      subtitle: 'Students working on a practical',        category: 'academics' },
  { src: physicsLab,     title: 'Physics Lab',                        subtitle: 'Students working on a practical',        category: 'academics' },
  { src: girlChild,      title: 'International Day of the Girl Child', subtitle: '2025',                                  category: 'academics' },
  { src: girlChildInt,   title: 'International Day of the Girl Child', subtitle: '2025',                                  category: 'academics' },
  { src: primarySchool,  title: 'Day Care Students in Primary School', subtitle: '2025',                                  category: 'academics' },
  { src: setPeerless,    title: 'PEERLESS SET',                       subtitle: 'Class of 2022',                          category: 'past_sets' },
  { src: setIndispensable, title: 'INDISPENSABLE SET',                subtitle: 'Class of 2023',                          category: 'past_sets' },
  { src: setExceptional, title: 'EXCEPTIONAL SET',                    subtitle: 'Class of 2024',                          category: 'past_sets' },
  { src: setDynamic,     title: 'DYNAMIC SET',                        subtitle: 'Class of 2025',                          category: 'past_sets' },
];

export default function Gallery() {
  return (
    <main className="page-top">
      <section className="page-hero">
        <h1>School Gallery</h1>
        <p>A visual glimpse into life, learning, and achievements at TIO College.</p>
      </section>

      {/* Caption banner */}
      <div className="gallery-caption-banner">
        <div className="container">
          <span>🏆</span>
          <p>
            TIO College placed <strong>third</strong> on{' '}
            <span className="highlight">World Environment Day</span>
          </p>
        </div>
      </div>

      <section className="gallery-page-section">
        <div className="container">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </main>
  );
}
