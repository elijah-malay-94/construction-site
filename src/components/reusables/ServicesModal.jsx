// src/components/reusables/ServicesModal.jsx
import React from 'react';
import { FaTimes, FaGoogle, FaFacebook, FaInstagram, FaCheckCircle } from 'react-icons/fa';

// Placeholder image for the background
const ServicesModal = ({ service, onClose }) => {
  const backgroundStyle = {
    backgroundImage: `url(${service.bgImage})`
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content services-modal" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          <FaTimes size={24} />
        </button>

        {/* Header/Hero Section */}
        <div className="services-modal-header" style={backgroundStyle}>
          <div className="modal-header-overlay">
            <h2>{service.title}</h2>
            <p>{service.tagline}</p>
          </div>
        </div>
        
        {/* Service Details Section */}
        <div className="services-modal-body">
          
          <div className="service-description">
            <p>{service.description}</p>
            <ul>
              {service.features.map((feature, index) => (
                <li key={index}><FaCheckCircle /> {feature}</li>
              ))}
            </ul>
          </div>

          {/* Contact Form and Social Login */}
          <div className="services-contact-block">
            <h3>Get a Free Consultation</h3>
            <form className="services-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Tell us about your project needs"></textarea>
              <button type="submit">Request Consultation</button>
            </form>

            <div className="social-login-divider">
              <span>OR CONNECT WITH</span>
            </div>

            <div className="social-login-buttons">
              <button className="social-btn google-btn"><FaGoogle /> Google</button>
              <button className="social-btn facebook-btn"><FaFacebook /> Facebook</button>
              <button className="social-btn instagram-btn"><FaInstagram /> Instagram</button>
            </div>
          </div>
        </div>

        {/* Footer (Simple footer for the modal) */}
        <div className="services-modal-footer">
          <p>We look forward to partnering with you on your construction goals.</p>
        </div>
      </div>
    </div>
  );
};

export default ServicesModal;