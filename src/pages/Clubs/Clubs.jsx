import React, { useState } from 'react';
import { ClubCard } from '../../components';
import { clubs } from '../../data/clubs';
import './Clubs.css';

const Clubs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [joinedClubs, setJoinedClubs] = useState([]);

  // Get unique categories
  const categories = ['all', ...new Set(clubs.map(club => club.category))];

  // Filter clubs based on search and category
  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         club.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleJoinClub = (clubId) => {
    if (joinedClubs.includes(clubId)) {
      setJoinedClubs(joinedClubs.filter(id => id !== clubId));
    } else {
      setJoinedClubs([...joinedClubs, clubId]);
    }
  };

  return (
    <div className="clubs-page page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Discover Clubs</h1>
          <p className="page-subtitle">
            Find communities that match your interests and connect with like-minded people
          </p>
        </div>

        <div className="clubs-filters">
          <div className="search-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search clubs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
            />
          </div>

          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'All Categories' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="clubs-results">
          <p className="results-count">
            Showing {filteredClubs.length} {filteredClubs.length === 1 ? 'club' : 'clubs'}
          </p>
        </div>

        <div className="grid grid-3">
          {filteredClubs.map(club => (
            <ClubCard 
              key={club.id} 
              club={club} 
              onJoin={handleJoinClub}
              isJoined={joinedClubs.includes(club.id)}
            />
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="no-results">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <h3>No clubs found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Clubs;
