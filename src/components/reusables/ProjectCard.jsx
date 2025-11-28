// src/components/reusables/ProjectCard.jsx
import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

// This component receives the project data and the function to open the modal
const ProjectCard = ({ project, openModal }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} className="project-image" />
      <div className="project-info">
        <h4>{project.title}</h4>
        <p>{project.topic}</p>
        
        {/* Button that opens the modal and passes the current project's data */}
        <button 
          className="project-details-btn" 
          onClick={() => openModal(project)}
        >
          View Details <FaExternalLinkAlt size={12} />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;