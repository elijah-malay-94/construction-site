// src/components/sections/TeamSection.jsx
import React from 'react';
import TeamCard from '../reusables/TeamCard';

// Team member data with placeholder image paths (make sure these are in your public/ folder)
const teamMembers = [
  { name: "John T. Mason", position: "Chief Executive Officer", image: "/ceo.jpg" },
  { name: "Sarah K. Jenkins", position: "Lead Project Manager", image: "/engineer.jpg" },
  { name: "David L. Chen", position: "Head of Operations", image: "/ai-generated-8.jpg" },
];

const TeamSection = () => {
  return (
    <section className="team-section">
      <h2 className="team-header">Our Team</h2>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <TeamCard
            key={index}
            image={member.image}
            name={member.name}
            position={member.position}
          />
        ))}
      </div>
    </section>
  );
};

export default TeamSection;