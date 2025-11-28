// src/pages/Projects.jsx
import React from 'react';
import { FaHardHat, FaCheckCircle, FaProjectDiagram, FaHouseDamage } from 'react-icons/fa';

// Placeholder image for the Projects Page Hero
const ProjectsHeroImage = '/cranes-3.jpg'; 

// Sample projects data for the grid (using generic images)
const fullProjectsData = [
  { id: 1, title: "Undergroung Highway", topic: "Residential", image: "/ai-generated-11.jpg" },
  { id: 2, title: "City Commerce Hub", topic: "Commercial", image: "/nike.jpg" },
  { id: 3, title: "Highway 5 Bridge", topic: "Infrastructure", image: "/skyway.jpg" },
  { id: 4, title: "Sport Stadium", topic: "Residential", image: "/stadium.jpg" },
  { id: 5, title: "Industrial Warehouse 3", topic: "Industrial", image: "/forklift.jpg" },
  { id: 6, title: "Downtown Renewal", topic: "Mixed-Use", image: "/u-a-e-hotel.jpg" },
];

const Projects = () => {
  return (
    <div className="projects-page">
      
      {/* 1. Page Header/Hero Section */}
      <section 
        className="projects-hero"
        style={{ backgroundImage: `url(${ProjectsHeroImage})` }}
      >
        <div className="projects-hero-content">
          <h1>Our Portfolio of Work</h1>
          <p>Excellence in construction, from high-rise commercial centers to vital public infrastructure.</p>
        </div>
      </section>
      
      {/* 2. Project Overview / Value Proposition */}
      <section className="project-overview-section">
        <div className="overview-text">
          <h2><FaHardHat /> Defining the Future of Construction</h2>
          <p>
            Every project we undertake is a testament to our dedication to quality, safety, and innovation. We leverage cutting-edge technology and time-tested methods to deliver structures that stand the test of time and exceed our clients' expectations.
          </p>
          <ul>
            <li><FaCheckCircle /> **Commitment to Quality:** Utilizing only certified materials.</li>
            <li><FaCheckCircle /> **Timely Delivery:** Proven track record of meeting deadlines.</li>
            <li><FaCheckCircle /> **Safety First:** Prioritizing zero-incident worksites.</li>
          </ul>
        </div>
        
        <div className="overview-image-placeholder">
          <FaHouseDamage size={100} color="#3498db" />
          <p>Project Planning Diagram Placeholder</p>
        </div>
      </section>
      
      {/* 3. Full Project Grid */}
      <section className="full-project-grid-section">
        <h2>Completed Projects</h2>
        <div className="full-projects-grid">
          {fullProjectsData.map((project) => (
            <div key={project.id} className="full-project-card">
              <img src={project.image} alt={project.title} className="full-project-image" />
              <div className="full-project-info">
                <h4>{project.title}</h4>
                <p className="project-topic">{project.topic}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Projects;