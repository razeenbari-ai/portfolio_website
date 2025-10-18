import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDuration(duration: string): string {
  return duration;
}

export function getNodeTypeColor(type: 'past' | 'present' | 'future'): string {
  switch (type) {
    case 'past':
      return 'text-gray-400';
    case 'present':
      return 'text-blue-400';
    case 'future':
      return 'text-green-400';
    default:
      return 'text-gray-400';
  }
}

export function getNodeGlowColor(type: 'past' | 'present' | 'future'): string {
  switch (type) {
    case 'past':
      return 'shadow-gray-500/20';
    case 'present':
      return 'shadow-blue-500/30';
    case 'future':
      return 'shadow-green-500/40';
    default:
      return 'shadow-gray-500/20';
  }
}
