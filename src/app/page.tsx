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
          className="fixed top-4 left-4 z-50"
        >
          <button
            onClick={() => setShowTimeline(false)}
            className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg px-4 py-2 text-sm text-primary hover:bg-primary/10 transition-all duration-300"
          >
            ← Back to Start
          </button>
        </motion.nav>
      )}
    </div>
  );
}
