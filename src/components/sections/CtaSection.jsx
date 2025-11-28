// src/components/sections/CtaSection.jsx
import React from 'react';
import { FaTruckMoving } from 'react-icons/fa'; 

// Placeholder paths (ensure these files are in your public/ folder)
const MixerImage = '/car-t.png'; 
const CtaBackground = '/construction-m1.jpg'; 

// Component accepts the openServicesModal function as a prop
const CtaSection = ({ openServicesModal }) => {
  return (
    <section 
      className="cta-section"
      // Apply background image via inline style
      style={{ backgroundImage: `url(${CtaBackground})` }} 
    >
      {/* Dark overlay to make text readable */}
      <div className="cta-overlay"></div>
      
      <div className="cta-content">
        <h2>Ready to Start Your Next Project?</h2>
        <p>
          We bring decades of experience, dedicated personnel, and top-tier machinery to every job. Reach out today and let's discuss how we can build your vision.
        </p>
        
        <button 
          onClick={openServicesModal} 
          className="cta-button"
        >
          Explore Services
        </button>
      </div>

      {/* Moving Mixer Animation Image */}
      <div className="mixer-animation-container">
        {/* The actual GIF/Image file */}
        <img src={MixerImage} alt="Moving concrete mixer" className="mixer-image" />
        <FaTruckMoving className="mixer-icon" />
      </div>
    </section>
  );
};

export default CtaSection;