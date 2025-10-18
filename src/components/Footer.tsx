'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="relative mt-32 py-16 px-4"
    >
      <div className="relative">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl blur-3xl" />
        
        <div className="relative bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-xl border border-primary/30 rounded-3xl p-12 max-w-6xl mx-auto shadow-2xl">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-4xl font-bold text-gradient mb-6">
              Connect to the Network
            </h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Ready to collaborate on the next generation of AI systems? Let&apos;s build something amazing together.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary to-accent text-black font-bold px-8 py-4 rounded-xl text-lg hover:shadow-2xl transition-all duration-300 neural-glow flex items-center justify-center space-x-3"
              >
                <ExternalLink className="w-5 h-5" />
                <span>View Resume</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-primary text-primary font-bold px-8 py-4 rounded-xl text-lg hover:bg-primary/10 hover:border-accent transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <Mail className="w-5 h-5" />
                <span>Contact Me</span>
              </motion.button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-8">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-secondary/50 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300"
              >
                <Github className="w-6 h-6 text-primary" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-secondary/50 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300"
              >
                <Linkedin className="w-6 h-6 text-primary" />
              </motion.a>
              <motion.a
                href="mailto:contact@example.com"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-secondary/50 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300"
              >
                <Mail className="w-6 h-6 text-primary" />
              </motion.a>
            </div>

            {/* Footer Text */}
            <div className="border-t border-primary/20 pt-8">
              <p className="text-gray-400 text-sm mb-2">
                © 2025 Muhammad Razeen Bari. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs">
                Built with Next.js, Framer Motion, and Tailwind CSS
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
