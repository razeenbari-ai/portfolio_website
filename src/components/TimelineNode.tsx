'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { TimelineNode as TimelineNodeType } from '@/data/timeline';
import { getNodeTypeColor, getNodeGlowColor } from '@/lib/utils';
import TechStack from './TechStack';

interface TimelineNodeProps {
  node: TimelineNodeType;
  index: number;
  isActive: boolean;
  orientation: 'vertical' | 'horizontal';
  isLeft?: boolean;
}

export default function TimelineNode({ node, index, isActive, orientation, isLeft = false }: TimelineNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const getNodeSize = () => {
    if (node.type === 'present') return 'w-6 h-6';
    if (node.type === 'future') return 'w-8 h-8';
    return 'w-4 h-4';
  };

  const getNodeGlow = () => {
    if (node.type === 'present') return 'neural-glow';
    if (node.type === 'future') return 'neural-glow';
    return '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative ${orientation === 'horizontal' ? 'flex-shrink-0 w-80' : 'w-full'}`}
    >
      {/* Timeline Separator - responsive: centered on md+, left/top on small screens */}
      <div className="absolute md:left-1/2 left-4 md:top-1/2 top-4 transform md:-translate-x-1/2 md:-translate-y-1/2 z-10">
        <motion.div
          className={`${getNodeSize()} rounded-full bg-gradient-to-br from-primary to-accent ${getNodeGlow()} flex items-center justify-center shadow-lg`}
          whileHover={{ scale: 1.3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="w-2 h-2 rounded-full bg-white" />

          {/* Pulse effect for active nodes */}
          {isActive && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary"
              animate={{ scale: [1, 2], opacity: [1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>
      </div>

      {/* Timeline Content - alternating sides on md+; stacked full-width on small screens */}
      <div
        className={`
          ${orientation === 'horizontal' ? 'relative mt-6' : ''}
          md:absolute md:top-1/2 md:transform md:-translate-y-1/2
          ${isLeft ? 'md:right-[calc(50%+3rem)]' : 'md:left-[calc(50%+3rem)]'}
          w-full md:w-80
          pl-20 md:pl-0
        `}
      >
        <motion.div
          className={`w-full md:w-80 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all duration-300 ${getNodeGlowColor(node.type)} shadow-lg hover:shadow-xl`}
          whileHover={{ scale: 1.02, y: -2 }}
          layout
        >
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white mb-1">{node.role}</h3>
            <p className="text-lg text-primary font-semibold mb-2">{node.company}</p>
          </div>

          {/* Highlights */}
          <div className="mb-4">
            <ul className="space-y-2">
              {node.highlights.slice(0, 2).map((highlight, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-gray-300 text-sm flex items-start"
                >
                  <span className="text-accent mr-2 mt-1">•</span>
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {node.tech.slice(0, 3).map((techName, idx) => (
              <motion.span
                key={techName}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="text-xs px-3 py-1 rounded-full bg-secondary/50 text-gray-300 border border-primary/20"
              >
                {techName}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
