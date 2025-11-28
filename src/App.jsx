import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Global Components ---
import Navbar from './components/global/Navbar';
import Footer from './components/global/Footer'; 

// --- Page Components ---
import Home from './pages/Home';
import About from './pages/About'; 
import Projects from './pages/Projects'; 
import Contact from './pages/Contact'; 

function App() {
  return (
    // The Router enables URL-based navigation across the entire app
    <Router>
      
      {/* Navbar is outside <Routes> so it appears on every page */}
      <Navbar /> 
      
      <main>
        {/* Routes renders the component based on the URL path */}
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Note: Links currently redirect to '/', but these are the correct routes */}
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      
      {/* Footer is outside <Routes> so it appears on every page */}
      <Footer />
      
    </Router>
  );
}

export default App;