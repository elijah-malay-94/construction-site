// src/components/sections/MachinerySection.jsx
import React from 'react';
import MachineCard from '../reusables/MachineCard';
import { FaUserTie } from 'react-icons/fa'; 

const machineData = [
  { title: "14 Transit Mixer", image: "/truck.png" },
  { title: "7 Excavator", image: "/excavator-2.png" },
  { title: "4 Tractor with Trolley", image: "/truck-1.png" },
  { title: "5 JCB", image: "/construction-m2.png" },
  { title: "4 Level Machine", image: "/bulldozer.png" },
  { title: "3 Concrete Vibrator", image: "/ai-generated-9.png" },
  { title: "3 Own RMC Plant", image: "/truck-2.png" },
  { title: "15 Sand Trucks", image: "/sand-truck.png" },
  { title: "10 Dump Truck", image: "/dump-truck.png" },
];

const MachinerySection = () => {
  return (
    <section className="machinery-section">
      <div className="machinery-header-content">
        <h2>
          <FaUserTie className="headman-icon" /> What Machinery We Have
        </h2>
        <p>
          Our inventory of state-of-the-art machinery ensures project efficiency, precision, and timely delivery. We invest heavily in maintaining a modern and reliable fleet.
        </p>
      </div>
      
      <div className="machine-grid">
        {machineData.map((machine, index) => (
          <MachineCard 
            key={index}
            image={machine.image}
            title={machine.title}
          />
        ))}
      </div>
    </section>
  );
};

export default MachinerySection;