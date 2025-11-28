// src/components/sections/ContactPreviewSection.jsx
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaUserTie } from 'react-icons/fa'; 
import { Link } from 'react-router-dom';

// Data for the contact details
const contactDetails = [
  { icon: <FaPhone />, text: "+1 (555) 123-4567", link: "tel:+15551234567" },
  { icon: <FaEnvelope />, text: "info@viteconstruct.com", link: "mailto:info@viteconstruct.com" },
  { icon: <FaMapMarkerAlt />, text: "101 Grand Boulevard, City, State", link: "/contact" },
];

const ContactPreviewSection = () => {
  return (
    <section className="contact-preview-section">
      <div className="contact-header-content">
        <h2>
          <FaUserTie className="headman-icon" /> Let's Build Together
        </h2>
        <p>
          Ready to turn your vision into a strong, tangible reality? Contact us today to schedule a consultation with our project management team.
        </p>
      </div>

      <div className="contact-grid">
        {contactDetails.map((detail, index) => (
          <div key={index} className="contact-item">
            <a href={detail.link} className="contact-link">
              <div className="contact-icon-wrapper">
                {detail.icon}
              </div>
              <p>{detail.text}</p>
            </a>
          </div>
        ))}
      </div>
      
      {/* Button to the full Contact Us page */}
      <div className="contact-button-wrapper">
        <Link to="/" className="contact-page-btn"> {/* Temporarily linking to Home as requested */}
          Visit Full Contact Page
        </Link>
      </div>
    </section>
  );
};

export default ContactPreviewSection;