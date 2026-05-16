import Contact from '@/components/Contact';
import About from '@/components/About';
'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Journey from '@/components/Journey'; // Renamed About to Journey to match template
import Footer from '@/components/Footer';
import portfolioData from '@/data/portfolio.json';

export default function Home() {
  return (
    <>
      <Navbar name={portfolioData.name} />
      <main className="main-container">
        <div className="content-wrapper">
          <Hero
            name={portfolioData.name}
            role={portfolioData.role}
            tagline={portfolioData.tagline}
          />
          <Projects projects={portfolioData.projects} />
          <Skills skills={portfolioData.skills} />
          <Journey
            currentRole={portfolioData.currentRole}
            highlights={portfolioData.highlights}
            about={portfolioData.about}
            name={portfolioData.name}
          />
          {/* Contact section is integrated into the Footer as per template */}
          <Footer email={portfolioData.contact.email} />
        </div>
      </main>
    </>
  );
}