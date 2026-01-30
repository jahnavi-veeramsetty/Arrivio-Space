import React from 'react';
import { Link } from 'react-router-dom';
import './ClubCard.css';

const ClubCard = ({ club, onJoin }) => {
  return (
    <div className="club-card card">
      <div className="club-card-image">
        <img src={club.image} alt={club.name} />
        <span className="club-category badge">{club.category}</span>
      </div>
      <div className="club-card-content">
        <h3 className="club-card-title">
          <Link to={`/clubs/${club.id}`}>{club.name}</Link>
        </h3>
        <p className="club-card-description">{club.description}</p>
        <div className="club-card-footer">
          <div className="club-members">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span>{club.members.toLocaleString()} members</span>
          </div>
          <button 
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.preventDefault();
              onJoin?.(club.id);
            }}
          >
            Join Club
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClubCard;
