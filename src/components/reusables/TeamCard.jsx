// src/components/reusables/TeamCard.jsx
import React from 'react';

const TeamCard = ({ image, name, position }) => {
  return (
    <div className="team-card">
      <img src={image} alt={`Photo of ${name}`} className="team-image" />
      <div className="team-info">
        <h3>{name}</h3>
        <p>{position}</p>
      </div>
    </div>
  );
};

// 👈 THIS LINE IS CRITICAL: It allows other files to import the component.
export default TeamCard;