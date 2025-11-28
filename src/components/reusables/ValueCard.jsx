// src/components/reusables/ValueCard.jsx

import React from 'react';

/**
 * Reusable component for displaying Mission, Vision, and Value (MVV) cards.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.icon - The React-icon component (e.g., <FaRocket />).
 * @param {string} props.title - The title of the card (e.g., "Our Mission").
 * @param {string} props.description - The descriptive text.
 */
const ValueCard = ({ icon, title, description }) => {
  return (
    <div className="mvv-card">
      
      {/* 1. Icon Wrapper (mvv-icon-wrapper) 
           This element receives the background color, size, and border-radius: 50% 
           from the CSS to create the circular accent block.
      */}
      <div className="mvv-icon-wrapper">
        
        {/* 2. The Icon (mvv-icon) 
             This element ensures the icon is centered and applies the white color 
             and the required font size (2.5rem).
        */}
        <div className="mvv-icon">
          {icon}
        </div>
      </div>
      
      {/* 3. Title and Description (Content) */}
      <h4 className="mvv-title">{title}</h4>
      <p className="mvv-description">{description}</p>
      
    </div>
  );
};

export default ValueCard;