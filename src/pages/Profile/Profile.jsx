import React from 'react';
import { Link } from 'react-router-dom';
import { currentUser } from '../../data/user';
import './Profile.css';

const Profile = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="profile-page page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-cover"></div>
          <div className="profile-info">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.username}
              className="profile-avatar"
            />
            <div className="profile-details">
              <h1 className="profile-name">{currentUser.username}</h1>
              <p className="profile-bio">{currentUser.bio}</p>
              <div className="profile-meta">
                <span className="profile-location">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {currentUser.location}
                </span>
                <span className="profile-joined">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  Joined {formatDate(currentUser.joinedDate)}
                </span>
              </div>
            </div>
            <div className="profile-actions">
              <button className="btn btn-secondary">Edit Profile</button>
              <Link to="/payment" className="btn btn-primary">Upgrade Plan</Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-card card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{currentUser.stats.clubsJoined}</span>
              <span className="stat-label">Clubs Joined</span>
            </div>
          </div>
          <div className="stat-card card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{currentUser.stats.eventsAttended}</span>
              <span className="stat-label">Events Attended</span>
            </div>
          </div>
          <div className="stat-card card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{currentUser.stats.postsWritten}</span>
              <span className="stat-label">Posts Written</span>
            </div>
          </div>
          <div className="stat-card card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{currentUser.stats.commentsGiven}</span>
              <span className="stat-label">Comments</span>
            </div>
          </div>
        </div>

        <div className="profile-content">
          {/* Joined Clubs */}
          <section className="profile-section card">
            <div className="section-header">
              <h2>Joined Clubs</h2>
              <Link to="/clubs" className="section-link">View All</Link>
            </div>
            <div className="clubs-list">
              {currentUser.joinedClubs.map(club => (
                <Link to={`/clubs/${club.id}`} key={club.id} className="club-item">
                  <div className="club-info">
                    <h4>{club.name}</h4>
                    <span className="club-role badge">{club.role}</span>
                  </div>
                  <span className="join-date">Joined {formatDate(club.joinedDate)}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Attended Events */}
          <section className="profile-section card">
            <div className="section-header">
              <h2>Event History</h2>
              <Link to="/events" className="section-link">Find Events</Link>
            </div>
            <div className="events-list">
              {currentUser.attendedEvents.map(event => (
                <div key={event.id} className="event-item">
                  <div className="event-date-badge">
                    <span className="event-day">
                      {new Date(event.date).getDate()}
                    </span>
                    <span className="event-month">
                      {new Date(event.date).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                  <div className="event-details">
                    <h4>{event.title}</h4>
                    <span className="event-club">{event.clubName}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
