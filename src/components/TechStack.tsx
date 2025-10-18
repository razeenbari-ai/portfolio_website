'use client';

import { motion } from 'framer-motion';

interface TechStackProps {
  tech: string[];
  isExpanded?: boolean;
}

export default function TechStack({ tech, isExpanded = false }: TechStackProps) {
  const getTechIcon = (techName: string) => {
    const icons: { [key: string]: string } = {
      'Python': '🐍',
      'TensorFlow': '🧠',
      'PyDub': '🎵',
      'Spleeter': '🎶',
      'OpenCV': '👁️',
      'NLTK': '📝',
      'LangChain': '🔗',
      'OpenAI': '🤖',
      'FastAPI': '⚡',
      'PostgreSQL': '🐘',
      'Docker': '🐳',
      'AWS': '☁️',
      'n8n': '🔄',
      'MongoDB': '🍃',
      'Redis': '🔴',
      'React Native': '📱',
      'TensorFlow Lite': '📱',
      'Firebase': '🔥',
      'Node.js': '🟢',
      'Anthropic': '🧬',
      'Vector DBs': '🗃️',
      'Kubernetes': '⚙️',
      'Advanced AI': '🚀',
      'Quantum Computing': '⚛️',
      'Neural Interfaces': '🧠',
      'AGI Research': '🌟'
    };
    return icons[techName] || '⚡';
  };

  const getTechColor = (techName: string) => {
    const colors: { [key: string]: string } = {
      'Python': 'text-yellow-400',
      'TensorFlow': 'text-orange-400',
      'LangChain': 'text-blue-400',
      'OpenAI': 'text-green-400',
      'FastAPI': 'text-purple-400',
      'Docker': 'text-blue-300',
      'AWS': 'text-orange-300',
      'React Native': 'text-blue-500',
      'MongoDB': 'text-green-500',
      'Node.js': 'text-green-600',
      'Kubernetes': 'text-blue-600',
      'Advanced AI': 'text-purple-500',
      'Quantum Computing': 'text-indigo-400',
      'AGI Research': 'text-pink-400'
    };
    return colors[techName] || 'text-gray-400';
  };

  if (!isExpanded) {
    return (
      <div className="flex flex-wrap gap-2">
        {tech.slice(0, 3).map((techName, index) => (
          <motion.span
            key={techName}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`text-xs px-2 py-1 rounded-full bg-secondary/50 ${getTechColor(techName)} border border-primary/20`}
          >
            {getTechIcon(techName)} {techName}
          </motion.span>
        ))}
        {tech.length > 3 && (
          <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-gray-400 border border-primary/20">
            +{tech.length - 3} more
          </span>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      <h4 className="text-sm font-semibold text-primary">Tech Stack</h4>
      <div className="flex flex-wrap gap-2">
        {tech.map((techName, index) => (
          <motion.div
            key={techName}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              delay: index * 0.05,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            className={`group relative`}
          >
            <div className={`text-sm px-3 py-2 rounded-lg bg-secondary/30 ${getTechColor(techName)} border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105`}>
              <span className="mr-2">{getTechIcon(techName)}</span>
              {techName}
            </div>
            
            {/* Hover effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
