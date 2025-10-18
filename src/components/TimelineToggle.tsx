'use client';

import { motion } from 'framer-motion';
import { LayoutGrid, LayoutList } from 'lucide-react';

interface TimelineToggleProps {
  orientation: 'vertical' | 'horizontal';
  onToggle: (orientation: 'vertical' | 'horizontal') => void;
}

export default function TimelineToggle({ orientation, onToggle }: TimelineToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed top-8 right-8 z-50"
    >
      <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg p-1">
        <div className="flex space-x-1">
          <motion.button
            onClick={() => onToggle('vertical')}
            className={`p-2 rounded-md transition-all duration-300 ${
              orientation === 'vertical'
                ? 'bg-primary text-black'
                : 'text-gray-400 hover:text-primary hover:bg-primary/10'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LayoutList className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            onClick={() => onToggle('horizontal')}
            className={`p-2 rounded-md transition-all duration-300 ${
              orientation === 'horizontal'
                ? 'bg-primary text-black'
                : 'text-gray-400 hover:text-primary hover:bg-primary/10'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LayoutGrid className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute top-full right-0 mt-2 bg-card/90 backdrop-blur-sm border border-primary/20 rounded-lg p-2 text-xs text-gray-300 whitespace-nowrap"
      >
        {orientation === 'vertical' ? 'Vertical Timeline' : 'Horizontal Timeline'}
      </motion.div>
    </motion.div>
  );
}
