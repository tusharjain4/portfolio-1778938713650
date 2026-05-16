'use client';

import React from 'react';

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

const Hero: React.FC<HeroProps> = ({ name, role, tagline }) => {
  const [firstName] = name.split(' ');
  const roleParts = role.split(' ');
  const rolePart1 = roleParts.slice(0, -1).join(' '); // e.g., "Software"
  const rolePart2 = roleParts[roleParts.length - 1]; // e.g., "Developer"

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-text-container">
            <h2 className="hero-hello">Hello</h2>
            <p className="hero-im">I&apos;m</p>
          </div>
          <p className="scroll-text">Scroll to explore</p>
          <img src="/assets/images/img_rectangle_1.png" alt="Developer portfolio showcase" className="hero-image" />
        </div>
        
        <div className="hero-right">
          <div className="title-stack">
            <div className="title-bg-top"></div>
            <div className="title-text-container">
              <p className="title-product">{rolePart1}</p>
              <div className="title-designer-section">
                <p className="title-designer">{rolePart2}</p>
                <p className="title-nikita">{firstName}</p>
              </div>
            </div>
            <div className="title-bg-bottom"></div>
          </div>
          
          <p className="hero-description">
            {tagline}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;