import React from 'react';
import styles from './AboutUsPage.module.css';

// Importing all the required components
import HeroSection from '../components/HeroSection';
import AboutNexusSection from '../components/AboutNexusSection';
import VisionSection from '../components/VisionSection';
import BusinessGrowthSection from '../components/BusinessGrowthSection';


const AboutUsPage = () => {
  return (
    <div className={styles.aboutUsPage}>
      {/* SECTION 1: HERO */}
      <HeroSection />

      {/* SECTION 2: ABOUT NEXUS */}
      <AboutNexusSection />

      {/* SECTION 3: VISION & MISSION WITH STAGGERED EFFECT */}
      <VisionSection />

      {/* SECTION 4: BUSINESS GROWTH */}
      <BusinessGrowthSection />
      
   
    </div>
  );
};

export default AboutUsPage;
