import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Card.css';

function Card({ id, title, description, image }) {
  return (
    <Link to={`/service/${id}`} className="card-link">
      <div className="card">
        <div className="card-image-container">
          <img src={image} alt={title} className="card-image" onError={(e) => {e.target.src='https://via.placeholder.com/400x300/667eea/ffffff?text=' + title.replace(' ', '+');}} />
          <div className="card-overlay"></div>
        </div>
        <div className="card-content">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
          <button className="card-button">View Details →</button>
        </div>
      </div>
    </Link>
  );
}

export default Card;
