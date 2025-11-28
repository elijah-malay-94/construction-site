// src/components/global/Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaBars, FaTimes } from 'react-icons/fa'; 
import { FaCity } from 'react-icons/fa6';

const Navbar = () => {
  // State to track if the mobile menu is open (true) or closed (false)
  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle the menu state
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      {/* Logo: Always visible, links to Home */}
      <Link to="/" className="logo-container" onClick={() => setIsOpen(false)}>
        <FaCity className="logo-icon" size={40} color='orange' />
        <h1 className="logo-text">Vite Construct</h1>
      </Link>
      
      {/* Menu Icon: Only visible on mobile, toggles isOpen state */}
      <div className="menu-icon" onClick={toggleMenu}>
        {/* Shows FaTimes (X) when open, FaBars (Hamburger) when closed */}
        {isOpen ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {/* Navigation Links: Class changes based on isOpen state */}
      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        
        {/* All links now point to their CORRECT paths */}
        <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
        <Link to="/about" className="nav-link" onClick={toggleMenu}>About Us</Link>    {/* 👈 RESTORED */}
        <Link to="/projects" className="nav-link" onClick={toggleMenu}>Projects</Link> {/* 👈 RESTORED */}
        <Link to="/contact" className="nav-link" onClick={toggleMenu}>Contact Us</Link> {/* 👈 RESTORED */}
      </div>
    </nav>
  );
};

export default Navbar;