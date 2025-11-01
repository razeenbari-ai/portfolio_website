'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '@/data/timeline';
import TimelineNode from './TimelineNode';
import TimelineToggle from './TimelineToggle';

export default function Timeline() {
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical');
  const [activeNode, setActiveNode] = useState<number>(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Update active node based on scroll position
  useEffect(() => {
    const updateActiveNode = () => {
      if (!timelineRef.current) return;
      
      const rect = timelineRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const timelineTop = rect.top + scrollTop;
      const timelineHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      const scrollProgress = (window.scrollY - timelineTop + viewportHeight) / timelineHeight;
      const nodeIndex = Math.min(Math.floor(scrollProgress * timelineData.length), timelineData.length - 1);
      
      setActiveNode(Math.max(0, nodeIndex));
    };

    window.addEventListener('scroll', updateActiveNode);
    updateActiveNode();

    return () => window.removeEventListener('scroll', updateActiveNode);
  }, []);

  const handleToggleOrientation = (newOrientation: 'vertical' | 'horizontal') => {
    setOrientation(newOrientation);
  };

  return (
    <div className="relative min-h-screen py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20 px-4"
      >
        <div className="relative">
          <motion.h2
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            AN ENGINEER
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-gray-300 mb-2"
          >
            Hello, I&apos;m
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            MUHAMMAD RAZEEN BARI
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-2xl md:text-3xl font-bold text-primary mb-8"
          >
            AI Specialist
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="border-2 border-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/10 transition-all duration-300"
          >
            START TIMELINE
          </motion.button>
        </div>
      </motion.div>

      {/* Timeline Toggle */}
      <TimelineToggle orientation={orientation} onToggle={handleToggleOrientation} />

      {/* Timeline Container */}
      <div ref={timelineRef} className="timeline-container">
        {orientation === 'vertical' ? (
          <div className="max-w-6xl mx-auto px-8 relative">
            
              {/* Central timeline line - centered on md+, left aligned on small screens */}
              <div className="absolute md:left-1/2 left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary opacity-60 md:transform md:-translate-x-1/2" />
              
              {/* Timeline nodes with alternating layout */}
              <div className="time-line-node space-y-24">
                {timelineData.map((node, index) => (
                  <div key={node.id} className="relative md:h-42 h-auto py-8 ">
                    <TimelineNode
                      node={node}
                      index={index}
                      isActive={activeNode === index}
                      orientation="vertical"
                      isLeft={index % 2 === 0}
                    />
                  </div>
                ))}
              </div>
         
          </div>
        ) : (
          <div className="px-4">
            {/* Enhanced horizontal timeline */}
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-40 rounded-full" />
              
              {/* Timeline nodes */}
              <div className="flex space-x-12 overflow-x-auto pb-12 touch-pan-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {timelineData.map((node, index) => (
                  <TimelineNode
                    key={node.id}
                    node={node}
                    index={index}
                    isActive={activeNode === index}
                    orientation="horizontal"
                    isLeft={false}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Progress indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-full p-2">
          <div className="flex space-x-2">
            {timelineData.map((_, index) => (
              <motion.div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${activeNode === index ? 'bg-primary scale-125' : 'bg-gray-600'}`}
                animate={{
                  scale: activeNode === index ? 1.25 : 1,
                  opacity: activeNode === index ? 1 : 0.5
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

    </div>
  );
}
