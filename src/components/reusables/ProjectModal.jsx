// src/components/reusables/ProjectModal.jsx
import React from 'react';
import { FaTimes, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

// Placeholder background images for different project topics
const ProjectModal = ({ project, onClose }) => {
  // Determine background based on project topic (e.g., Residential, Commercial)
  const backgroundStyle = {
    backgroundImage: `url(${project.bgImage})`
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          <FaTimes size={24} />
        </button>

        {/* Header/Hero Section */}
        <div className="modal-header" style={backgroundStyle}>
          <div className="modal-header-overlay">
            <h1>{project.title}</h1>
            <h3>{project.topic}</h3>
          </div>
        </div>
        
        {/* Project Details Section */}
        <div className="modal-body">
          <p>{project.description}</p>

          {/* Contact Form */}
          <div className="modal-contact-form">
            <h2>Inquire About This Project</h2>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message / Query"></textarea>
              <button type="submit">Submit Inquiry</button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <p><FaMapMarkerAlt /> {project.address}</p>
          <p><FaEnvelope /> {project.contactEmail}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;