import React from 'react';
import { Link } from 'react-router-dom';
import './AlumniCard.css';

export default function AlumniCard({ id, name, role, image, profilePath }) {
  return (
    <div className="alumni-card">
      <div className="alumni-card__img-wrap">
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>
      <div className="alumni-card__body">
        <h4 className="alumni-card__name">{name}</h4>
        <p className="alumni-card__role">{role}</p>
        <Link to={`/alumni/${id}`} className="alumni-card__btn">
          View Profile
        </Link>
      </div>
    </div>
  );
}
