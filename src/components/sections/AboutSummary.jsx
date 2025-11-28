// src/components/sections/AboutSummary.jsx
import React from 'react';
import { FaUserTie } from 'react-icons/fa'; // Requires 'npm install react-icons'

// Placeholder image for the section
const AboutImage = '/ai-generated-12.png'; 

const AboutSummary = () => {
  return (
    <section className="about-summary-section">
      <div className="summary-image-container">
        <img 
          src={AboutImage} 
          alt="A construction manager looking over blueprints" 
          className="summary-image" 
        />
      </div>
      
      <div className="summary-content">
        <h2>
          <FaUserTie className="headman-icon" /> About Us
        </h2>
        <p>
          Established over a decade ago, our company is built on a foundation of integrity, quality, and partnership. We specialize in delivering large-scale commercial and residential projects, prioritizing efficiency and sustainable building practices. Our team of certified professionals is committed to transforming visions into reality, ensuring every project is completed on time and exceeds client expectations.
        </p>
        <p>
          We believe that every structure we build contributes to a stronger community. Let us partner with you on your next endeavor.
        </p>
      </div>
    </section>
  );
};

export default AboutSummary;