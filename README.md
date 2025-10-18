# AI Journey Portfolio

An interactive timeline portfolio showcasing Muhammad Razeen Bari's evolution as an AI engineer, from Jr. ML Engineer to AI Specialist. Built with Next.js 14, Framer Motion, and Tailwind CSS.

## 🚀 Features

- **Interactive Timeline**: Vertical and horizontal timeline views with smooth animations
- **Neural Network Aesthetics**: AI-inspired design with particle effects and glowing elements
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion powered transitions and scroll-triggered effects
- **Expandable Experience Cards**: Detailed view of each career phase with metrics and tech stacks
- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom AI theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: IBM Plex Mono

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Updating Timeline Data

Edit `src/data/timeline.ts` to update your career information:

```typescript
export const timelineData: TimelineNode[] = [
  {
    id: 'your-company',
    year: '2024',
    role: 'Your Role',
    company: 'Your Company',
    duration: 'Jan 2024 - Present',
    highlights: [
      'Your achievement 1',
      'Your achievement 2',
    ],
    metrics: [
      { label: 'Metric 1', value: 'Value 1' },
    ],
    tech: ['Technology 1', 'Technology 2'],
    description: 'Your description',
    type: 'present'
  },
  // ... more entries
];
```

### Customizing Colors

Update the CSS variables in `src/app/globals.css`:

```css
:root {
  --background: #0a0a0f;
  --foreground: #e0e0e0;
  --primary: #00e5ff;    /* Electric blue */
  --accent: #39ff14;      /* Neon green */
  --secondary: #1a1a2e;
  --card: #16213e;
}
```

### Adding New Tech Icons

Update the `getTechIcon` function in `src/components/TechStack.tsx`:

```typescript
const icons: { [key: string]: string } = {
  'YourTech': '🔥',
  // ... more icons
};
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## 📱 Responsive Design

- **Mobile**: Vertical timeline only, touch-friendly interactions
- **Tablet**: Both timeline orientations available
- **Desktop**: Full experience with all animations and effects

## 🎯 Future Enhancements

### Phase 2 Features (Post-MVP)

- [ ] **3D Neural Network Background**: Three.js powered 3D particle system
- [ ] **AI Voiceover Narrator**: Text-to-speech narration of the journey
- [ ] **RAG Chatbot Assistant**: Interactive AI assistant for portfolio queries
- [ ] **Skill Growth Visualization**: Animated charts showing skill progression
- [ ] **Graph View Mode**: Neural map visualization of career connections
- [ ] **Project Demo Embeds**: Live demos and interactive project previews
- [ ] **Blog/Learning Section**: Articles and insights about AI development
- [ ] **Dark/Light Theme Toggle**: Additional theme options

### Advanced Features

- [ ] **Real-time Data**: Dynamic updates from external APIs
- [ ] **Analytics Dashboard**: Visitor interaction tracking
- [ ] **Multi-language Support**: Internationalization
- [ ] **PWA Features**: Offline support and app-like experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Muhammad Razeen Bari**
- AI Specialist @ Spark AI
- LinkedIn: [Your LinkedIn Profile]
- Email: [Your Email]
- GitHub: [Your GitHub Profile]

## 🙏 Acknowledgments

- Inspired by neural network visualizations and AI aesthetics
- Built with modern web technologies and best practices
- Special thanks to the open-source community

---

*"From simple models to intelligent automation systems - watch the evolution of an AI engineer's neural network."*