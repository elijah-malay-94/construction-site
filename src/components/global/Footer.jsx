// src/components/global/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaCity } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Column 1: Logo and About Blurb */}
        <div className="footer-col about-col">
          <Link to="/" className="logo-container footer-logo">
            <FaCity className="logo-icon" size={28} color='orange' />
            <span className="logo-text">Vite Construct</span>
          </Link>
          <p>
            Building the future, block by block. We deliver excellence in residential, commercial, and infrastructure projects across the region.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col links-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/">Our Services</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Information */}
        <div className="footer-col contact-col">
          <h4>Get In Touch</h4>
          <p><FaMapMarkerAlt /> 101 Grand Boulevard, City, State, 90210</p>
          <p><FaPhone /> +1 (555) 123-4567</p>
          <p><FaEnvelope /> info@viteconstruct.com</p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Vite Construct. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;