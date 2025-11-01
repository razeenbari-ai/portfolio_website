'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onStartTimeline: () => void;
}

export default function Hero({ onStartTimeline }: HeroProps) {
  const [currentText, setCurrentText] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [showButton, setShowButton] = useState(false);

  const loadingSequence = useMemo(() => [
    'Initializing AI Engineer Evolution Sequence...',
    'Loading NeuraSphere → Syscrowd → Appedology → Spark AI',
    'System Ready.',
    'Muhammad Razeen Bari v5.0'
  ], []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < loadingSequence.length) {
        setCurrentText(loadingSequence[currentStep]);
        setCurrentStep(currentStep + 1);
      } else {
        setShowButton(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [currentStep, loadingSequence]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 sm:px-6 md:px-10">
      {/* Background gradient */}
      <div className="absolute inset-0 neural-gradient opacity-30" />

      {/* Main content */}
      <div className="text-center z-10 w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          {/* Terminal box */}
          <div className="main-terminal bg-black/20 backdrop-blur-sm border border-primary/30 rounded-lg  sm:p-6 max-w-2xl mx-auto text-left">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            <div>
              <div className="text-primary text-xs sm:text-sm mb-6">
                <span className="text-accent">root@ai-portfolio</span>
                <span className="text-gray-400">:~$</span>
                <span className="text-primary ml-2">./initialize.sh</span>
              </div>

              <div className="text-foreground text-xs sm:text-sm space-y-4 mb-8">
                {loadingSequence.slice(0, currentStep).map((text, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.5 }}
                    className="terminalText flex items-center gap-5 "
                  >
                    <span className="text-accent mr-2 ">{'>'}</span>
                    <span className={index === loadingSequence.length - 1 ? 'text-gradient text-base sm:text-lg font-semibold' : ''}>
                      {text}
                    </span>
                  </motion.div>
                ))}

                {currentStep < loadingSequence.length && (
                  <motion.div
                    className="terminalText flex items-center  gap-5"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                  >
                    <span className="text-accent mr-2">{'>'}</span>
                    <span >{currentText}</span>
                    <span className="text-primary ml-1">█</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-2xl sm:text-4xl md:text-6xl font-bold text-gradient text-center"
          >
            AI Journey Portfolio
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 sm:mb-16 px-2"
          >
            From Jr. ML Engineer to AI Specialist — Watch the evolution of an AI engineer&apos;s neural network
          </motion.p>

          {/* Start button */}
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              onClick={onStartTimeline}
              className="start-time-line bg-gradient-to-r from-primary to-accent text-black font-semibold p-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:scale-105 transition-all duration-300 neural-glow"
            >
              START TIMELINE
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Floating elements (hidden on mobile for cleaner layout) */}
      <div className="hidden sm:block absolute top-20 left-20 w-4 h-4 bg-primary rounded-full floating neural-pulse" />
      <div className="hidden sm:block absolute top-40 right-32 w-2 h-2 bg-accent rounded-full floating neural-pulse" style={{ animationDelay: '1s' }} />
      <div className="hidden sm:block absolute bottom-32 left-32 w-3 h-3 bg-primary rounded-full floating neural-pulse" style={{ animationDelay: '2s' }} />
      <div className="hidden sm:block absolute bottom-20 right-20 w-2 h-2 bg-accent rounded-full floating neural-pulse" style={{ animationDelay: '0.5s' }} />
    </div>
  );
}
