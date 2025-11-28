// src/components/sections/ProjectsPreviewSection.jsx
import React from 'react';
import ProjectCard from '../reusables/ProjectCard';
import { FaUserTie } from 'react-icons/fa';

// Sample data for the project cards
const projectsData = [
  { 
    title: "Eco Green Towers", 
    topic: "Residential", 
    image: "/ai-generated-7.jpg", 
    bgImage: "/guangzhou.jpg",
    description: "Built with certified sustainable materials and featuring a LEED Gold rating, this project sets a new standard for urban ecological living.",
    address: "10 Downing Street", contactEmail: "eco@construct.com",
  },
  { 
    title: "City Commerce Hub", 
    topic: "Commercial Office", 
    image: "/nike.jpg",
    bgImage: "/nike.jpg",
    description: "A 20-story office tower designed for future flexibility, using modular construction techniques to reduce build time by 20%.",
    address: "45 Wall Street", contactEmail: "hub@construct.com",
  },
  { 
    title: "Highway 5 Bridge", 
    topic: "Infrastructure", 
    image: "/guangzhou.jpg", 
    bgImage: "/bridge.jpg",
    description: "Critical infrastructure project involving complex engineering for seismic resilience. Completed in collaboration with local government.",
    address: "I-5 Interchange", contactEmail: "bridge@construct.com",
  },

   { 
    title: "Domestic Homes", 
    topic: "Residential", 
    image: "/ai-generated-2.png", 
    bgImage: "/cranes-3.jpg",
    description: "Built with certified sustainable materials and featuring a LEED Gold rating, this project sets a new standard for urban ecological living.",
    address: "10 Downing Street", contactEmail: "eco@construct.com",
  },
  { 
    title: "Commerce City", 
    topic: "Commercial Office", 
    image: "/ai-generated-3.jpg",
    bgImage: "/cranes.jpg",
    description: "A 20-story office tower designed for future flexibility, using modular construction techniques to reduce build time by 20%.",
    address: "45 Wall Street", contactEmail: "hub@construct.com",
  },
  { 
    title: "5 ⭐⭐⭐⭐⭐ Hotel", 
    topic: "Infrastructure", 
    image: "/ai-generated-6.jpg", 
    bgImage: "/ai-generated-7.jpg",
    description: "Critical infrastructure project involving complex engineering for seismic resilience. Completed in collaboration with local government.",
    address: "I-5 Interchange", contactEmail: "bridge@construct.com",
  },
];

// This component expects 'openModal' as a prop from Home.jsx
const ProjectsPreviewSection = ({ openModal }) => {
  return (
    <section className="projects-preview-section">
      <div className="projects-header-content">
        <h2>
          <FaUserTie className="headman-icon" /> Our Recent Projects
        </h2>
        <p>
          Explore a selection of our successful construction projects across residential, commercial, and infrastructure sectors.
        </p>
      </div>
      
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <ProjectCard 
            key={index}
            project={project}
            openModal={openModal} // Pass the modal handler down to the card
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsPreviewSection;