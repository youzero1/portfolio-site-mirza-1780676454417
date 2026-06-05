import type { Project, Skill, Experience } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with real-time inventory, dynamic cart, and seamless checkout experience built with modern web technologies.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '2',
    title: 'AI Dashboard Analytics',
    description: 'Interactive data analytics dashboard powered by machine learning insights. Real-time charts, predictive modeling, and automated reporting for business intelligence.',
    tags: ['Python', 'React', 'D3.js', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '3',
    title: 'Social Media App',
    description: 'A modern social networking application with real-time messaging, content sharing, and interactive community features.',
    tags: ['React Native', 'Firebase', 'Redux'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '4',
    title: 'DevOps Monitoring Tool',
    description: 'A comprehensive infrastructure monitoring solution with alerting, log aggregation, and performance metrics visualization.',
    tags: ['Go', 'Kubernetes', 'Prometheus', 'Grafana'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    id: '5',
    title: 'Crypto Portfolio Tracker',
    description: 'Track your crypto investments in real time with price alerts, portfolio analytics, and market insights.',
    tags: ['Vue.js', 'WebSocket', 'Chart.js'],
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    id: '6',
    title: 'Design System Library',
    description: 'A comprehensive UI component library with full accessibility support, theming, and detailed Storybook documentation.',
    tags: ['React', 'Storybook', 'CSS-in-JS', 'Jest'],
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&q=80',
    githubUrl: 'https://github.com',
    featured: false,
  },
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Vue.js', level: 80, category: 'frontend' },
  { name: 'CSS / Tailwind', level: 92, category: 'frontend' },
  { name: 'Node.js', level: 88, category: 'backend' },
  { name: 'Python', level: 82, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  { name: 'Docker', level: 85, category: 'tools' },
  { name: 'Git / GitHub', level: 93, category: 'tools' },
  { name: 'AWS', level: 72, category: 'tools' },
  { name: 'Figma', level: 80, category: 'design' },
];

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Senior Frontend Engineer',
    company: 'TechCorp Inc.',
    period: '2022 – Present',
    description: 'Leading frontend development for a suite of B2B SaaS products used by 50,000+ users.',
    highlights: [
      'Architected a component library reducing development time by 40%',
      'Led migration from JavaScript to TypeScript across 3 large codebases',
      'Mentored a team of 5 junior engineers',
      'Improved core web vitals scores by 60% through performance optimization',
    ],
  },
  {
    id: '2',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2020 – 2022',
    description: 'Built and maintained multiple web applications from scratch in a fast-paced startup environment.',
    highlights: [
      'Developed real-time features using WebSockets and Redis',
      'Implemented CI/CD pipelines reducing deployment time by 70%',
      'Built RESTful APIs serving 1M+ requests per day',
      'Integrated third-party payment systems (Stripe, PayPal)',
    ],
  },
  {
    id: '3',
    role: 'Junior Web Developer',
    company: 'Digital Agency Co.',
    period: '2018 – 2020',
    description: 'Worked on diverse client projects spanning e-commerce, marketing sites, and web applications.',
    highlights: [
      'Delivered 20+ client projects on time and within budget',
      'Built responsive, accessible UIs for enterprise clients',
      'Collaborated with design and marketing teams',
      'Introduced automated testing practices to the team',
    ],
  },
];

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
