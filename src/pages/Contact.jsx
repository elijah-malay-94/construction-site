// src/pages/Contact.jsx
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

// Placeholder image for the Contact Page Hero
const ContactHeroImage = '/ai-generated-5.jpg'; 

const Contact = () => {
  return (
    <div className="contact-page">
      
      {/* 1. Page Header/Hero Section */}
      <section 
        className="contact-hero"
        style={{ backgroundImage: `url(${ContactHeroImage})` }}
      >
        <div className="contact-hero-content">
          <h1>Get In Touch With Our Team</h1>
          <p>We're ready to discuss your next construction project. Reach out to us through any of the channels below.</p>
        </div>
      </section>
      
      {/* 2. Contact Details Grid */}
      <section className="contact-details-section">
        <div className="detail-item">
          <FaMapMarkerAlt className="detail-icon" />
          <h3>Our Location</h3>
          <p>101 Grand Boulevard, City, State, 90210</p>
        </div>
        
        <div className="detail-item">
          <FaPhone className="detail-icon" />
          <h3>Call Us Anytime</h3>
          <p>Office: +1 (555) 123-4567</p>
          <p>Mobile: +1 (555) 987-6543</p>
        </div>
        
        <div className="detail-item">
          <FaEnvelope className="detail-icon" />
          <h3>Email Us</h3>
          <p>General Inquiry: info@viteconstruct.com</p>
          <p>Sales: sales@viteconstruct.com</p>
        </div>

        <div className="detail-item">
          <FaClock className="detail-icon" />
          <h3>Working Hours</h3>
          <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
          <p>Emergency Support: 24/7</p>
        </div>
      </section>
      
      {/* 3. Contact Form & Map Section */}
      <section className="contact-form-map-section">
        <div className="contact-form-container">
          <h2>Send Us A Message</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Full Name" required />
            <input type="email" placeholder="Your Email Address" required />
            <input type="tel" placeholder="Your Phone Number" />
            <textarea rows="6" placeholder="Your Project Details / Message" required></textarea>
            <button type="submit" className="form-submit-btn">Send Inquiry</button>
          </form>
        </div>
        
        {/* Placeholder for the Map (e.g., Google Maps iframe) */}
        <div className="map-container">
          <iframe 
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10000.0!2d-74.005974!3d40.712776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDU5JzMzLjQiTiA3NMKwMDInNTYuMSJX!5e0!3m2!1sen!2sus!4v1625464000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </div>
  );
};

export default Contact;