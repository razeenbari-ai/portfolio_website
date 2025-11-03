'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Timeline from '@/components/Timeline';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  const [showTimeline, setShowTimeline] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const handleStartTimeline = () => {
    setShowTimeline(true);
    setTimeout(() => {
      timelineRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Hero Section */}
      {!showTimeline && (
        <Hero onStartTimeline={handleStartTimeline} />
      )}

      {/* Timeline Section */}
      <motion.div
        ref={timelineRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: showTimeline ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className={showTimeline ? 'block' : 'hidden'}
      >
        <Timeline />
        <Footer />
      </motion.div>

      {/* Navigation */}
      {showTimeline && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed top-8 left-8 z-50"
        >
          <motion.button
            onClick={() => setShowTimeline(false)}
            className="group relative bg-gradient-to-r from-card/90 to-card/80 backdrop-blur-md border border-primary/30 rounded-xl px-6 py-3 text-sm font-semibold text-white hover:border-primary/60 transition-all duration-300 shadow-lg hover:shadow-primary/20 overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Button content */}
            <div className="relative flex items-center gap-2">
              <motion.span
                className="text-primary text-lg"
                animate={{ x: [0, -4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ←
              </motion.span>
              <span className="text-gray-200 group-hover:text-white transition-colors">
                Back to Start
              </span>
            </div>
          </motion.button>
        </motion.nav>
      )}
    </div>
  );
}
