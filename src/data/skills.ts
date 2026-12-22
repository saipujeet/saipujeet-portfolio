import type { SkillCategory } from '../types/portfolio';

/**
 * Editable technical skills grouped into 5 clear categories with recognizable icons.
 * Every skill explicitly declares whether it has been:
 *   - 'used': used directly in FoodBridge or TrustPay (or stated project workflow)
 *   - 'learning': currently learning / strengthening (edit freely to match your roadmap)
 *
 * No fabricated proficiency percentages are used.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across backend services and typed frontend applications.',
    skills: [
      { name: 'Java 17', iconKey: 'java', status: 'used', context: 'FoodBridge backend' },
      { name: 'TypeScript', iconKey: 'typescript', status: 'used', context: 'FoodBridge frontend' },
      { name: 'JavaScript', iconKey: 'javascript', status: 'used', context: 'TrustPay full stack' },
      { name: 'SQL', iconKey: 'sql', status: 'learning', context: 'Strengthening query tuning & schema design' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'REST API frameworks, security layers, ORMs, and real-time messaging servers.',
    skills: [
      { name: 'Spring Boot', iconKey: 'springboot', status: 'used', context: 'FoodBridge (v3.2.3)' },
      { name: 'Spring Security', iconKey: 'springsecurity', status: 'used', context: 'FoodBridge RBAC' },
      { name: 'Spring Data JPA', iconKey: 'spring', status: 'used', context: 'FoodBridge persistence' },
      { name: 'Spring WebSocket', iconKey: 'websocket', status: 'used', context: 'FoodBridge real-time updates' },
      { name: 'Node.js', iconKey: 'nodejs', status: 'used', context: 'TrustPay runtime' },
      { name: 'Express.js', iconKey: 'express', status: 'used', context: 'TrustPay API server' },
      { name: 'Prisma', iconKey: 'prisma', status: 'used', context: 'TrustPay ORM' },
      { name: 'Socket.IO', iconKey: 'socketio', status: 'used', context: 'TrustPay chat & notifications' },
      { name: 'JWT', iconKey: 'jwt', status: 'used', context: 'TrustPay authentication' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Modern UI libraries, client-side routing, styling, and interactive mapping.',
    skills: [
      { name: 'React', iconKey: 'react', status: 'used', context: 'FoodBridge (React 19) & TrustPay' },
      { name: 'Vite', iconKey: 'vite', status: 'used', context: 'FoodBridge bundler' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', status: 'used', context: 'FoodBridge styling' },
      { name: 'React Router', iconKey: 'reactrouter', status: 'used', context: 'FoodBridge routing' },
      { name: 'Axios', iconKey: 'axios', status: 'used', context: 'FoodBridge HTTP client' },
      { name: 'Leaflet', iconKey: 'leaflet', status: 'used', context: 'FoodBridge map views' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'In-memory development databases and relational cloud storage.',
    skills: [
      { name: 'PostgreSQL', iconKey: 'postgresql', status: 'used', context: 'TrustPay' },
      { name: 'H2 Database', iconKey: 'h2', status: 'used', context: 'FoodBridge (in-memory)' },
      { name: 'Supabase', iconKey: 'supabase', status: 'used', context: 'TrustPay managed DB' },
      { name: 'MySQL', iconKey: 'mysql', status: 'learning', context: 'Persistent relational setup' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control, API testing, collaboration, and build tooling.',
    skills: [
      { name: 'Git', iconKey: 'git', status: 'used', context: 'Version control' },
      { name: 'GitHub', iconKey: 'github', status: 'used', context: 'Repository hosting & collaboration' },
      { name: 'Postman', iconKey: 'postman', status: 'used', context: 'REST API testing & inspection' },
      { name: 'Docker', iconKey: 'docker', status: 'learning', context: 'Containerized workflows' },
      { name: 'JUnit', iconKey: 'junit', status: 'learning', context: 'Automated Java testing' },
    ],
  },
];

export const homeTechHighlights = [
  { name: 'Java 17', iconKey: 'java' },
  { name: 'Spring Boot', iconKey: 'springboot' },
  { name: 'Spring Security', iconKey: 'springsecurity' },
  { name: 'PostgreSQL', iconKey: 'postgresql' },
  { name: 'Node.js', iconKey: 'nodejs' },
  { name: 'Express.js', iconKey: 'express' },
  { name: 'React', iconKey: 'react' },
  { name: 'TypeScript', iconKey: 'typescript' },
];
