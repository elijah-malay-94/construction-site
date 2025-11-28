// src/components/sections/StatsSection.jsx
import React from 'react';
import { FaTachometerAlt, FaHammer, FaHardHat, FaLayerGroup } from 'react-icons/fa'; // Icons for the stats and image

const statsData = [
  { 
    figure: "10", 
    plus: "+", 
    text: "Years of Experience", 
    color: "#e74c3c", // Red/Terracotta 
    icon: <FaHardHat /> 
  },
  { 
    figure: "40", 
    plus: "+", 
    text: "Machineries", 
    color: "#2ecc71", // Green 
    icon: <FaTachometerAlt /> 
  },
  { 
    figure: "35", 
    plus: "+", 
    text: "Projects Completed", 
    color: "#f39c12", // Orange/Yellow 
    icon: <FaHammer /> 
  },
];

// Placeholder image for the right side
const StatsImage = '/ai-generated-2.png'; 

const StatsSection = () => {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <div 
            key={index} 
            className="stat-box" 
            style={{ backgroundColor: stat.color }}
          >
            <div className="figure-wrapper">
              <span className="figure">{stat.figure}</span>
              <span className="plus" style={{ color: stat.color }}>{stat.plus}</span>
            </div>
            <h4 className="stat-text">{stat.text}</h4>
          </div>
        ))}
      </div>

      <div className="stats-image-container">
        <img 
          src={StatsImage} 
          alt="Construction site overview" 
          className="stats-image" 
        />
        <div className="image-overlay-icon">
          <FaLayerGroup size={40} />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;