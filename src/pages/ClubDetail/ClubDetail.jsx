import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { EventCard } from '../../components';
import { getClubById } from '../../data/clubs';
import { getEventsByClubId } from '../../data/events';
import './ClubDetail.css';

const ClubDetail = () => {
  const { id } = useParams();
  const [isJoined, setIsJoined] = useState(false);
  
  const club = getClubById(id);
  const clubEvents = getEventsByClubId(id);

  if (!club) {
    return (
      <div className="club-detail-page page">
        <div className="container">
          <div className="not-found">
            <h2>Club not found</h2>
            <p>The club you're looking for doesn't exist.</p>
            <Link to="/clubs" className="btn btn-primary">
              Back to Clubs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="club-detail-page page">
      <div className="club-hero">
        <img src={club.image} alt={club.name} className="club-hero-image" />
        <div className="club-hero-overlay"></div>
        <div className="container">
          <div className="club-hero-content">
            <span className="badge badge-primary">{club.category}</span>
            <h1 className="club-title">{club.name}</h1>
            <p className="club-tagline">{club.description}</p>
            <div className="club-stats">
              <div className="club-stat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span>{club.members.toLocaleString()} members</span>
              </div>
              <div className="club-stat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>Founded {club.founded}</span>
              </div>
              <div className="club-stat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>{club.meetingSchedule}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="club-content">
          <div className="club-main">
            <section className="club-section">
              <h2>About This Club</h2>
              <p>{club.fullDescription}</p>
            </section>

            {clubEvents.length > 0 && (
              <section className="club-section">
                <h2>Upcoming Events</h2>
                <div className="club-events">
                  {clubEvents.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="club-sidebar">
            <div className="sidebar-card card">
              <h3>Join {club.name}</h3>
              <p>Become a member to participate in events, discussions, and connect with fellow enthusiasts.</p>
              <button 
                className={`btn ${isJoined ? 'btn-secondary' : 'btn-primary'} btn-lg`}
                onClick={() => setIsJoined(!isJoined)}
                style={{ width: '100%' }}
              >
                {isJoined ? 'Leave Club' : 'Join Club'}
              </button>
            </div>

            <div className="sidebar-card card">
              <h3>Club Details</h3>
              <ul className="detail-list">
                <li>
                  <span className="detail-label">Category</span>
                  <span className="detail-value">{club.category}</span>
                </li>
                <li>
                  <span className="detail-label">Members</span>
                  <span className="detail-value">{club.members.toLocaleString()}</span>
                </li>
                <li>
                  <span className="detail-label">Founded</span>
                  <span className="detail-value">{club.founded}</span>
                </li>
                <li>
                  <span className="detail-label">Meetings</span>
                  <span className="detail-value">{club.meetingSchedule}</span>
                </li>
              </ul>
            </div>

            <div className="sidebar-card card">
              <h3>Share This Club</h3>
              <div className="share-buttons">
                <button className="share-btn" aria-label="Share on Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </button>
                <button className="share-btn" aria-label="Share on LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </button>
                <button className="share-btn" aria-label="Copy link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </svg>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ClubDetail;
