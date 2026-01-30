import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ClubCard, EventCard } from '../../components';
import { clubs } from '../../data/clubs';
import { events } from '../../data/events';
import './Home.css';

const Home = () => {
  const featuredClubs = clubs.slice(0, 4);
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Connect with Communities<br />
                <span className="highlight">Around the World</span>
              </h1>
              <p className="hero-description">
                Join vibrant communities of passionate people. Discover clubs that match your interests, 
                attend inspiring events, and build meaningful connections across the globe.
              </p>
              <div className="hero-actions">
                <Link to="/clubs" className="btn btn-primary btn-lg">
                  Explore Clubs
                </Link>
                <Link to="/events" className="btn btn-secondary btn-lg">
                  View Events
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">15K+</span>
                  <span className="stat-label">Active Members</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Global Clubs</span>
                </div>
                <div className="stat">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Monthly Events</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <Globe />
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Introduction */}
      <section className="chatbot-intro">
        <div className="container">
          <div className="chatbot-intro-content">
            <div className="chatbot-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                <line x1="9" y1="9" x2="9.01" y2="9"></line>
                <line x1="15" y1="9" x2="15.01" y2="9"></line>
              </svg>
            </div>
            <div className="chatbot-text">
              <h2>Need Help Navigating?</h2>
              <p>
                Our Community Guide is here to help! Click the chat bubble in the bottom right 
                corner to get personalized recommendations, find clubs, discover events, and more.
              </p>
            </div>
            <div className="chatbot-arrow">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Clubs */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Clubs</h2>
              <p className="section-subtitle">
                Discover communities that match your passions
              </p>
            </div>
            <Link to="/clubs" className="btn btn-secondary">
              View All Clubs
            </Link>
          </div>
          <div className="grid grid-4">
            {featuredClubs.map(club => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Upcoming Events</h2>
              <p className="section-subtitle">
                Don't miss these exciting opportunities to connect
              </p>
            </div>
            <Link to="/events" className="btn btn-secondary">
              View All Events
            </Link>
          </div>
          <div className="grid grid-3">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Join the Community?</h2>
            <p>
              Start your journey today. Connect with like-minded individuals, 
              learn new skills, and be part of something meaningful.
            </p>
            <div className="cta-actions">
              <Link to="/clubs" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/payment" className="btn btn-secondary btn-lg">
                View Membership Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
