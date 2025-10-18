export interface TimelineNode {
  id: string;
  year: string;
  role: string;
  company: string;
  duration: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  description: string;
  type: 'past' | 'present' | 'future';
}

export const timelineData: TimelineNode[] = [
  {
    id: 'proxima-ai',
    year: '2022',
    role: 'Jr. ML Engineer',
    company: 'Proxima AI',
    duration: 'Jan 2022 - Dec 2022',
    highlights: [
      'Built Urdu Conversational Chatbot',
      'Improved speech synthesis using cloning techniques',
    ],
    metrics: [
      { label: 'Models Deployed', value: '5+' },
      { label: 'Accuracy Improvement', value: '15%' },
      { label: 'Processing Speed', value: '3x faster' }
    ],
    tech: ['Python', 'TensorFlow', 'PyDub'],
    description: 'Started my AI journey at Proxima AI, focusing on natural language processing and speech synthesis.',
    type: 'past'
  },
  {
    id: 'neurasphere',
    year: '2023-2024',
    role: 'AI Engineer',
    company: 'NeuraSphere',
    duration: 'Jan 2023 - Dec 2024',
    highlights: [
      'Developed GenAI bots for clients',
      'Led team of Jr. Engineers',
    ],
    metrics: [
      { label: 'Team Size', value: '4 engineers' },
      { label: 'Lead Conversion', value: '+300%' },
      { label: 'Automation Efficiency', value: '40%' },
      { label: 'Client Satisfaction', value: '95%' }
    ],
    tech: ['LangChain', 'OpenAI', 'FastAPI'],
    description: 'Advanced to AI Engineer role at NeuraSphere, specializing in Generative AI applications.',
    type: 'past'
  },
  {
    id: 'syscrowd',
    year: '2024',
    role: 'AI Engineer',
    company: 'Syscrowd',
    duration: 'Jan 2024 - Jun 2024',
    highlights: [
      'Developed custom AI sales agents',
      'Optimized data collection and preprocessing',
    ],
    metrics: [
      { label: 'Workflows Created', value: '12+' },
      { label: 'Process Automation', value: '60%' },
      { label: 'Document Processing', value: '90% accuracy' }
    ],
    tech: ['Python', 'RAG', 'n8n'],
    description: 'Focused on AI automation and workflow optimization at Syscrowd.',
    type: 'past'
  },
  {
    id: 'appedology',
    year: '2024',
    role: 'AI/ML Engineer',
    company: 'Appedology',
    duration: 'Jul 2024 - Dec 2024',
    highlights: [
      'Optimized medical document processing',
      'Deployed RAG-based chatbot on landing page',
    ],
    metrics: [
      { label: 'Mobile Apps', value: '3 deployed' },
      { label: 'Inference Speed', value: '<100ms' },
      { label: 'User Engagement', value: '+45%' }
    ],
    tech: ['Python', 'RAG', 'n8n'],
    description: 'Specialized in mobile AI applications at Appedology.',
    type: 'past'
  },
  {
    id: 'spark-ai',
    year: '2025-Present',
    role: 'AI Specialist',
    company: 'Spark AI',
    duration: 'Jan 2025 - Present',
    highlights: [
      'Automated sales pipeline',
    ],
    metrics: [
      { label: 'AI Agents Deployed', value: '8+' },
      { label: 'Workflow Efficiency', value: '+70%' },
      { label: 'Team Mentored', value: '5 engineers' },
      { label: 'Research Papers', value: '2 published' }
    ],
    tech: ['LangChain', 'OpenAI', 'Anthropic'],
    description: 'Current role as AI Specialist at Spark AI, focusing on advanced GenAI agents.',
    type: 'present'
  }
];
