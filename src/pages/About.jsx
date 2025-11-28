// src/pages/About.jsx
import React from 'react';
import { FaHistory, FaBullseye, FaHandsHelping, FaUserTie } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import sections already built for the homepage
import MvvSection from '../components/sections/MvvSection'; // Mission, Vision, Values

// Placeholder images
const AboutHeroImage = '/construction-engineer.jpg'; 
const HistoryImage = '/bridge.jpg'; 

const About = () => {
  return (
    <div className="about-page">
      
      {/* 1. Page Header/Hero Section */}
      <section 
        className="about-hero"
        style={{ backgroundImage: `url(${AboutHeroImage})` }}
      >
        <div className="about-hero-content">
          <h1>Building Trust, Delivering Excellence.</h1>
          <p>Learn more about our dedication, history, and the values that drive every project we undertake.</p>
        </div>
      </section>
      
      {/* 2. Company History Section */}
      <section className="company-history-section">
        <div className="history-image-container">
          <img src={HistoryImage} alt="Founding construction project" className="history-image" />
        </div>
        <div className="history-text">
          <h2><FaHistory /> Our Story & Milestones</h2>
          <p>
            **Vite Construct** was founded over 10 years ago on the principle of delivering unparalleled quality and integrity in construction. Starting with small residential projects, we quickly gained a reputation for timely completion and meticulous craftsmanship.
          </p>
          <p>
            Today, we are a leading regional contractor, specializing in complex commercial and infrastructure developments. Our success is measured not just by the structures we build, but by the strong, lasting relationships we forge with our clients. We believe in transparency and collaboration from concept to completion.
          </p>
          <ul>
            <li>**2015:** Founded and completed first major residential complex.</li>
            <li>**2019:** Expanded fleet with modern heavy machinery.</li>
            <li>**2023:** Achieved zero lost-time incidents for five consecutive years.</li>
          </ul>
        </div>
      </section>
      
      {/* 3. Reused MVV Section (The code for MvvSection.jsx handles the icons and grid) */}
      {/* Note: The MvvSection will render here, reinforcing the core identity. */}
      <MvvSection />

      {/* 4. Leadership Callout Section */}
      <section className="leadership-callout-section">
        <div className="leadership-content">
          <h2><FaUserTie /> Meet Our Leadership</h2>
          <p>
            Our leadership team combines decades of industry experience with a passion for innovation. They guide our mission to be the most trusted name in construction.
          </p>
          <Link to="/" className="leadership-btn"> {/* Linking to home page for simplicity, or to a detailed Team page */}
            View Full Team Profiles
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;