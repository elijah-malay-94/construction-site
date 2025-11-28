// src/components/reusables/MachineCard.jsx
import React from 'react';

const MachineCard = ({ image, title }) => {
  return (
    <div className="machine-card">
      <img src={image} alt={title} className="machine-image" />
      <div className="machine-title-wrapper">
         <h4>{title}</h4>
      </div>
    </div>
  );
};

export default MachineCard;