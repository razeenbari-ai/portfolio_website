'use client';

import { motion } from 'framer-motion';
import { Mail, ExternalLink, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <motion.footer
      role="contentinfo"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="relative flex flex-col items-center justify-center text-center gap-3
       py-12 md:py-16 px-4 w-full border-t border-cyan-400/30 bg-gradient-to-b from-[#061826] to-[#03101A] text-gray-300 rounded-2xl overflow-hidden"
    >
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-mono font-semibold text-[#00FF9C] mb-4">
        Connect to the Network
      </h2>

      {/* Subtitle */}
      <p className="max-w-2xl text-base sm:text-lg text-gray-400 mb-8">
        Ready to collaborate on the next generation of AI systems? Let&apos;s build something amazing together.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-10 w-full sm:w-auto">
        <Link
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View resume (opens in new tab)"
          className="footer-button flex items-center gap-2 border border-cyan-400  rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black font-semibold transition-all duration-300 shadow-[0_0_20px_#00fff2] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <ExternalLink className="w-4 h-4" aria-hidden />
          <span className="p-6">View Resume</span>
        </Link>

        <a
          href="mailto:youremail@example.com"
          aria-label="Email contact"
          className="footer-button flex items-center gap-2 border border-cyan-400 px-4 py-2 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black font-semibold transition-all duration-300 shadow-[0_0_20px_#00fff2] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
      
          <span className="p-6">Contact Me</span>
        </a>

        <a
          href="https://linkedin.com/in/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open LinkedIn profile (opens in new tab)"
          className="footer-button flex items-center gap-2 border border-cyan-400  rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          
          <span className="p-6">LinkedIn</span>
        </a>
      </div>

      {/* Footer bottom */}
      <div className="text-xs text-gray-500">
        © 2025 Muhammad Razeen Bari. All rights reserved.
        <div className="mt-1 text-[10px] text-gray-600">
          Built with Next.js, Framer Motion, and Tailwind CSS
        </div>
      </div>

      {/* Neon Glow Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-2 bg-cyan-400 rounded-full blur-2xl opacity-80" />
      </div>
    </motion.footer>
  );
}
