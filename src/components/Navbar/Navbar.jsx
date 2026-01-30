import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
              <ellipse cx="20" cy="20" rx="8" ry="18" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="2" y1="20" x2="38" y2="20" stroke="currentColor" strokeWidth="1.5"/>
              <ellipse cx="20" cy="20" rx="18" ry="8" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </div>
          <span className="logo-text">Arrivo</span>
        </Link>

        <button 
          className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <NavLink 
            to="/clubs" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Clubs
          </NavLink>
          <NavLink 
            to="/events" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Events
          </NavLink>
          <NavLink 
            to="/blogs" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Blogs
          </NavLink>
          <NavLink 
            to="/chat" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            Chat
          </NavLink>
        </div>

        <div className="navbar-actions">
          <Link to="/profile" className="navbar-profile" onClick={closeMobileMenu}>
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" 
              alt="Profile" 
              className="avatar avatar-sm"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
