import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleString('default', { month: 'short' }),
      year: date.getFullYear()
    };
  };

  const { day, month } = formatDate(event.date);

  return (
    <div className="event-card card">
      <div className="event-card-image">
        <img src={event.image} alt={event.title} />
        <div className="event-date-badge">
          <span className="event-day">{day}</span>
          <span className="event-month">{month}</span>
        </div>
      </div>
      <div className="event-card-content">
        <div className="event-tags">
          {event.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="badge">{tag}</span>
          ))}
        </div>
        <h3 className="event-card-title">
          <Link to={`/events`}>{event.title}</Link>
        </h3>
        <p className="event-card-description">{event.description}</p>
        <div className="event-meta">
          <div className="event-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>{event.time}</span>
          </div>
          <div className="event-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>{event.location}</span>
          </div>
        </div>
        <div className="event-card-footer">
          <div className="event-club">
            <span>Hosted by</span>
            <Link to={`/clubs/${event.clubId}`}>{event.clubName}</Link>
          </div>
          <div className="event-attendees">
            <span>{event.attendees}/{event.maxAttendees}</span>
            <span className="attendees-label">attending</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
