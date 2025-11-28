// src/components/sections/HeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";

const HeroImage = "/futur.jpg";

const HeroSection = () => {
    return (
        <section 
            className="hero-section" 
            style={{ backgroundImage: `url(${HeroImage})` }}
        >
            <div className="hero-overlay"></div>
            
            <div className="hero-content">
                <h1>BUILDING TOMORROW, TODAY</h1>
                <p>Trusted construction solutions for a stronger future.</p>
                
                <Link to="/contact" className="hero-button">
                    GET IN TOUCH
                </Link>
            </div>
        </section>
    );
};

export default HeroSection;