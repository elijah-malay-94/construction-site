// src/components/sections/MvvSection.jsx
import React from 'react';
import ValueCard from '../reusables/ValueCard';
import { FaUserTie, FaRocket, FaBullseye, FaHandsHelping } from 'react-icons/fa'; // Requires react-icons

const mvvData = [
  { 
    title: "Our Mission", 
    icon: <FaRocket />, 
    description: "To deliver high-quality, sustainable construction solutions that exceed client expectations and contribute positively to community development." 
  },
  { 
    title: "Our Vision", 
    icon: <FaBullseye />, 
    description: "To be the region's most trusted and innovative construction partner, setting the benchmark for safety, efficiency, and architectural excellence." 
  },
  { 
    title: "Our Values", 
    icon: <FaHandsHelping />, 
    description: "Integrity, Safety, Collaboration, and Innovation—these principles guide every decision we make and every structure we build." 
  },
];

const MvvSection = () => {
  return (
    <section className="mvv-section">
      <div className="mvv-header-content">
        <h2>
          <FaUserTie className="headman-icon" /> Our Core Identity
        </h2>
        <p>
          Our foundation is stronger than concrete. It is built on a clear purpose, a forward-looking vision, and a set of shared principles that define who we are and how we operate.
        </p>
      </div>
      
      <div className="mvv-grid">
        {mvvData.map((item, index) => (
          <ValueCard 
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default MvvSection;