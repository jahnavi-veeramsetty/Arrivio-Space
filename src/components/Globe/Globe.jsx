import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clubs } from '../../data/clubs';
import './Globe.css';

const Globe = () => {
  const navigate = useNavigate();
  const [rotation, setRotation] = useState(0);
  const [hoveredClub, setHoveredClub] = useState(null);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  useEffect(() => {
    let animationId;
    
    const animate = () => {
      if (isAutoRotating) {
        setRotation(prev => (prev + 0.2) % 360);
      }
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationId);
  }, [isAutoRotating]);

  // Convert lat/lng to x,y position on the globe visualization
  const getClubPosition = (lat, lng, index) => {
    // Simplified positioning for visual effect
    const adjustedLng = (lng + rotation) % 360;
    const radLat = (lat * Math.PI) / 180;
    const radLng = (adjustedLng * Math.PI) / 180;
    
    const x = 200 + Math.cos(radLat) * Math.sin(radLng) * 140;
    const y = 200 - Math.sin(radLat) * 140;
    const z = Math.cos(radLat) * Math.cos(radLng);
    
    // Only show if on front side of globe
    const visible = z > -0.3;
    const opacity = visible ? Math.max(0.3, (z + 1) / 2) : 0;
    
    return { x, y, opacity, visible };
  };

  const handleClubClick = (clubId) => {
    navigate(`/clubs/${clubId}`);
  };

  return (
    <div 
      className="globe-container"
      onMouseEnter={() => setIsAutoRotating(false)}
      onMouseLeave={() => setIsAutoRotating(true)}
    >
      <svg viewBox="0 0 400 400" className="globe-svg">
        {/* Gradient definitions */}
        <defs>
          <radialGradient id="globeGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="var(--color-bg-cream)" />
            <stop offset="100%" stopColor="var(--color-bg-warm)" />
          </radialGradient>
          <radialGradient id="glowGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Outer glow */}
        <circle cx="200" cy="200" r="180" fill="url(#glowGradient)" />
        
        {/* Main globe */}
        <circle 
          cx="200" 
          cy="200" 
          r="150" 
          fill="url(#globeGradient)"
          stroke="var(--color-border)"
          strokeWidth="2"
        />
        
        {/* Globe grid lines */}
        <g className="globe-grid" style={{ transform: `rotateY(${rotation}deg)` }}>
          {/* Latitude lines */}
          {[-60, -30, 0, 30, 60].map((lat) => (
            <ellipse
              key={`lat-${lat}`}
              cx="200"
              cy={200 - (lat / 90) * 130}
              rx={Math.cos((lat * Math.PI) / 180) * 145}
              ry={Math.cos((lat * Math.PI) / 180) * 20}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="0.5"
              opacity="0.4"
            />
          ))}
          
          {/* Longitude lines */}
          {[0, 30, 60, 90, 120, 150].map((lng) => (
            <ellipse
              key={`lng-${lng}`}
              cx="200"
              cy="200"
              rx={Math.sin(((lng + rotation) * Math.PI) / 180) * 20}
              ry="145"
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="0.5"
              opacity={Math.abs(Math.cos(((lng + rotation) * Math.PI) / 180)) * 0.4 + 0.1}
            />
          ))}
        </g>
        
        {/* Club markers */}
        {clubs.map((club, index) => {
          const pos = getClubPosition(club.location.lat, club.location.lng, index);
          if (!pos.visible) return null;
          
          return (
            <g
              key={club.id}
              className="club-marker"
              style={{ opacity: pos.opacity }}
              transform={`translate(${pos.x}, ${pos.y})`}
              onClick={() => handleClubClick(club.id)}
              onMouseEnter={() => setHoveredClub(club)}
              onMouseLeave={() => setHoveredClub(null)}
            >
              <circle
                r={hoveredClub?.id === club.id ? 12 : 8}
                fill="var(--color-primary)"
                className="marker-dot"
              />
              <circle
                r={hoveredClub?.id === club.id ? 18 : 14}
                fill="var(--color-primary)"
                opacity="0.3"
                className="marker-pulse"
              />
            </g>
          );
        })}
        
        {/* Center decorative element */}
        <circle 
          cx="200" 
          cy="200" 
          r="8" 
          fill="var(--color-primary)"
          opacity="0.2"
        />
      </svg>
      
      {/* Hovered club tooltip */}
      {hoveredClub && (
        <div className="globe-tooltip">
          <h4>{hoveredClub.name}</h4>
          <p>{hoveredClub.members.toLocaleString()} members</p>
          <span className="tooltip-hint">Click to explore</span>
        </div>
      )}
      
      {/* Legend */}
      <div className="globe-legend">
        <div className="legend-item">
          <span className="legend-dot"></span>
          <span>Active Communities</span>
        </div>
        <p className="legend-hint">Hover over dots to see clubs</p>
      </div>
    </div>
  );
};

export default Globe;
