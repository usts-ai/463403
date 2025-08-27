import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import PopularArtisans from '../components/PopularArtisans';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';
import { motion, useScroll } from 'framer-motion';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Smooth scroll to section when clicking on mobile menu
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to top button functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <Header />
      
      <main>
        <Hero />
        <Services />
        <PopularArtisans />
        <HowItWorks />
        <Testimonials />
        <CallToAction />
      </main>

      <Footer />

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-5 right-5 bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-blue-500 z-20 hover:bg-blue-50 transition-colors duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>

      {/* Mobile App Mockup - Floating UI element to enhance mobile app feeling */}
      <motion.div 
        className="fixed left-5 bottom-5 bg-white rounded-full shadow-lg p-3 z-20 md:flex items-center hidden"
        whileHover={{ scale: 1.05 }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <div className="relative w-10 h-10 mr-3">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse" />
          <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        <div className="text-sm">
          <div className="font-medium">Téléchargez l'app</div>
          <div className="text-gray-500 text-xs">Pour une meilleure expérience</div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
