// src/components/sections/FeaturesSection.jsx
import React from 'react';
import { FaUserTie, FaCheckCircle } from 'react-icons/fa'; // Headman and Check icon

// Placeholder image for the section
const FeaturesImage = '/ai-generated-3.jpg'; 

const FeaturesSection = () => {
  const features = [
    { 
      title: 'Safety First Culture',
      description: 'We adhere to the highest industry safety standards, conducting regular audits and training to ensure zero-incident worksites.',
    },
    { 
      title: 'Transparent Communication',
      description: 'Clients receive daily updates and dedicated project management contact, ensuring full clarity from groundbreaking to completion.',
    },
    { 
      title: 'Guaranteed Quality',
      description: 'We use only premium, certified materials and employ expert craftspeople, backing our work with a comprehensive quality guarantee.',
    },
    { 
      title: 'Sustainable Practices',
      description: 'Our commitment includes waste reduction, energy-efficient designs, and sourcing local, eco-friendly materials whenever possible.',
    },
  ];

  return (
    <section className="features-section">
      <div className="features-content">
        <p className="intro-paragraph">
          Our success is rooted in our disciplined approach to construction management and unwavering commitment to client goals. We don't just build structures; we build enduring partnerships.
        </p>
        
        <h2 className="section-title">Why Choose Us</h2>
        <h2 className="section-subtitle">
          <FaUserTie className="headman-icon" /> Our Commitments
        </h2>

        <div className="features-checklist">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <h3>
                <FaCheckCircle className="check-icon" /> {feature.title}
              </h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="features-image-container">
        <img 
          src={FeaturesImage} 
          alt="Architect working on site" 
          className="features-image" 
        />
      </div>
    </section>
  );
};

export default FeaturesSection;