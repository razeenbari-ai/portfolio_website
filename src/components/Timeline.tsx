'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '@/data/timeline';
import TimelineNode from './TimelineNode';

export default function Timeline() {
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

  return (
    <div className="relative min-h-screen py-20 pb-32">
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
            My Roadmap...
          </motion.h2>
        </div>
      </motion.div>

      {/* Timeline Container */}
      <div ref={timelineRef} className="timeline-container mb-40">
        <div className="max-w-6xl mx-auto px-8 relative pb-24">
          
            {/* Central timeline line - centered on md+, left aligned on small screens */}
            <div className="absolute md:left-1/2 left-10 top-0 w-1 bg-gradient-to-b from-primary via-accent to-primary opacity-60 md:transform md:-translate-x-1/2" style={{ height: `calc(100% - 10rem)` }} />
            
            {/* Timeline nodes with alternating layout */}
            <div className="time-line-node space-y-32">
              {[...timelineData].reverse().map((node, index) => (
                <div key={node.id} className="relative md:h-42 h-auto py-12 ">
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
      </div>

    </div>
  );
}
