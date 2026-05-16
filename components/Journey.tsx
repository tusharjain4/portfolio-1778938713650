'use client';

import React from 'react';

interface JourneyProps {
  currentRole: string;
  highlights: string[];
  about: string;
  name: string;
}

const Journey: React.FC<JourneyProps> = ({ currentRole, highlights, about, name }) => {
  return (
    <section className="journey-section">
      <div className="journey-content">
        <h2 className="journey-title">My Journey</h2>
        
        <div className="journey-list" role="list">
          <article className="journey-item" role="listitem">
            <div className="journey-header">
              <div className="journey-icon">
                <img src="/assets/images/img_icon_building_2.svg" alt="Work icon" />
              </div>
              <div className="journey-info">
                <h3 className="journey-institution">{currentRole}</h3>
                <p className="journey-period">Current</p>
              </div>
            </div>
            <div className="journey-details">
              <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
              <p className="journey-description">
                {highlights.join(' ')}
              </p>
            </div>
          </article>
          
          <article className="journey-item" role="listitem">
            <div className="journey-header">
              <div className="journey-icon">
                <img src="/assets/images/img_icon_building_2.svg" alt="About icon" />
              </div>
              <div className="journey-info">
                <h3 className="journey-institution">{name} - About Me</h3>
                <p className="journey-period">Summary</p>
              </div>
            </div>
            <div className="journey-details">
              <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
              <p className="journey-description">
                {about}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Journey;