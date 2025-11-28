import React, { useState } from 'react';

// --- Import all Section Components ---
import HeroSection from '../components/sections/HeroSection';
import AboutSummary from '../components/sections/AboutSummary'; 
import FeaturesSection from '../components/sections/FeaturesSection'; 
import TeamSection from '../components/sections/TeamSection';
import CtaSection from '../components/sections/CtaSection';
import MvvSection from '../components/sections/MvvSection';
import StatsSection from '../components/sections/StatsSection';
import MachinerySection from '../components/sections/MachinerySection';
import PillingJackDisplay from '../components/sections/PillingJackDisplay';
import ProjectsPreviewSection from '../components/sections/ProjectsPreviewSection'; // Projects section has buttons to trigger modal

// --- Import Reusable Modal Components ---
import ProjectModal from '../components/reusables/ProjectModal';
import ServicesModal from '../components/reusables/ServicesModal'; // 👈 NEW MODAL IMPORT

// --- MODAL DATA DEFINITIONS ---

// Sample data for the Project Details modal (passed by ProjectCard button)
const initialProjectModalData = {
  title: "Grand Bay Towers",
  topic: "High-Rise Residential",
  description: "A state-of-the-art residential complex featuring sustainable materials, smart-home integration, and panoramic city views. Completed on time and under budget, demonstrating our commitment to excellence.",
  address: "123 Ocean Drive, Metro City",
  contactEmail: "grandbay@construct.com",
  bgImage: "/construction-engineer.jpg"
};

// Sample data for the Services modal (triggered by CTA button)
const initialServicesData = {
  title: "Integrated Construction Services",
  tagline: "Your Vision, Our Expertise, Built Together.",
  description: "We offer comprehensive construction solutions tailored to meet the complexity and scale of your development. Our services cover the entire project lifecycle, ensuring seamless execution and superior results.",
  features: [
    "Full-Service Project Management",
    "Design-Build Solutions",
    "High-Rise Residential & Commercial",
    "Public Infrastructure Works",
    "Piling and Foundation Expertise"
  ],
  bgImage: "/construction-engineer.jpg"
};


const Home = () => {
  // State for Project Modal
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectModalData, setProjectModalData] = useState(initialProjectModalData);
  
  // State for Services Modal
  const [showServicesModal, setShowServicesModal] = useState(false); // 👈 NEW STATE
  const [servicesModalData, setServicesModalData] = useState(initialServicesData); // 👈 NEW STATE

  // Function to open the Project Details Modal (used by ProjectsPreviewSection)
  const openProjectModal = (data) => {
    setProjectModalData(data);
    setShowProjectModal(true);
  };
  
  // Function to open the Services Modal (used by CtaSection)
  const openServicesModal = () => { // 👈 NEW FUNCTION
    // Assuming one type of service modal for now
    setShowServicesModal(true);
  };

  return (
    <div className="home-page">
      {/* --- HOMEPAGE SECTIONS --- */}
      <HeroSection /> 
      <AboutSummary />
      <FeaturesSection />
      <TeamSection /> 
      <CtaSection openServicesModal={openServicesModal} /> 
      
      <MvvSection />
      <StatsSection /> 
      <MachinerySection />
      <PillingJackDisplay />
      <ProjectsPreviewSection openModal={openProjectModal} /> 
      
      {showProjectModal && (
        <ProjectModal 
          project={projectModalData}
          onClose={() => setShowProjectModal(false)}
        />
      )}
      
      {/* Services Modal */}
      {showServicesModal && (
        <ServicesModal
          service={servicesModalData}
          onClose={() => setShowServicesModal(false)}
        />
      )}
    </div>
  );
};

export default Home;