// src/components/sections/PillingJackDisplay.jsx
import React from 'react';
import { FaBolt } from 'react-icons/fa'; // Icon for the image overlay

// Placeholder image for the Pilling Jack
const PillingJackImage = '/tool.png'; 

const PillingJackDisplay = () => {
  return (
    <section className="pilling-jack-section">
      <div className="jack-card">
        <div className="jack-image-container">
          <img 
            src={PillingJackImage} 
            alt="Pilling Jack machine" 
            className="jack-image" 
          />
          {/* Icon overlay on the left middle of the image */}
          <div className="jack-icon-overlay">
            <FaBolt size={30} />
          </div>
        </div>
        
        <div className="jack-info">
          <h2>
            2500 Sqft.
            <span className="unit-span">MMs</span> {/* Span element for MMs */}
          </h2>
          <h3>Pilling Jack</h3>
        </div>
      </div>
    </section>
  );
};

export default PillingJackDisplay;