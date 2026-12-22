import type { ProfileData } from '../types/portfolio';

/**
 * Single editable source of truth for your personal portfolio information.
 * Replace any placeholder values marked with `isPlaceholder: true` with your
 * verified details before publishing.
 *
 * Honesty policy: Never invent college, dates, CGPA, email, phone, internships,
 * certificates, addresses, or metrics.
 */
export const profileData: ProfileData = {
  name: 'Saipujeet',
  initials: 'SP',
  roleHeadline: 'Java Developer | Backend Developer',
  roleTags: ['Java 17', 'Spring Boot', 'Spring Security', 'Node.js', 'PostgreSQL', 'React'],
  tagline: 'Building structured backend systems and practical full-stack web applications.',
  summary:
    '4th-year Computer Science student focused on Java development, backend engineering, role-based systems, and building practical full-stack applications.',
  location: '[Your City, India]',
  locationIsPlaceholder: true,
  availability: 'Seeking Java Developer & Backend Developer Roles',

  avatar: {
    imagePath: null,
    alt: 'Saipujeet profile avatar',
  },

  contactForm: {
    endpointUrl: null,
  },

  cityMap: {
    enabled: false,
    cityLabel: '[Your City, State — City-level only]',
    isPlaceholder: true,
    embedUrl: null,
  },

  about: {
    intro: [
      'I am a 4th-year Computer Science student focused on Java development, backend engineering, and building practical full-stack applications that model real multi-role workflows.',
      'My hands-on work centers on designing clean REST APIs, relational data models, authentication and role-based access control, and real-time communication layers—connecting Spring Boot or Node.js backends to responsive React frontends.',
    ],
    careerObjective:
      'To contribute as a Java Developer or Backend Developer on a product-focused engineering team where I can build maintainable services, strengthen my database and system design fundamentals, and grow through code reviews and real production delivery.',
    engineeringInterests: [
      {
        title: 'Backend Architecture',
        description:
          'Layered controller-service-repository design, clean domain boundaries, and predictable REST API contracts.',
        icon: 'server',
      },
      {
        title: 'Data Modeling & Persistence',
        description:
          'Relational schema design using Spring Data JPA and Prisma across H2 and PostgreSQL workflows.',
        icon: 'database',
      },
      {
        title: 'Auth & Access Control',
        description:
          'Securing multi-role applications with Spring Security, JWT authentication, and strict role boundaries.',
        icon: 'shield',
      },
      {
        title: 'Full-Stack Integration',
        description:
          'Connecting backend APIs and WebSocket/Socket.IO channels to accessible, typed React interfaces.',
        icon: 'layers',
      },
    ],
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/saipujeet',
      url: 'https://github.com/saipujeet',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: '[Add your LinkedIn URL]',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Update socials[linkedin].url in src/data/profile.ts',
    },
    {
      id: 'email',
      label: 'Email',
      value: '[your.email@example.com]',
      url: null,
      isPlaceholder: true,
      placeholderNote: 'Update socials[email] with your real email address in src/data/profile.ts',
    },
  ],

  resume: {
    filePath: '/resume/Saipujeet_Resume.pdf',
    fileName: 'Saipujeet_Resume.pdf',
    lastUpdated: null,
    expectedSections: [
      'Education details (institution, degree, expected graduation)',
      'Technical skills organized across Java, Backend, Frontend, Databases & Tools',
      'Featured projects: FoodBridge & TrustPay with repository links',
      'Verified contact details (email, GitHub, LinkedIn)',
    ],
  },

  education: [
    {
      id: 'btech-cs',
      degree: '[Degree Title — e.g., B.Tech / B.E. in Computer Science]',
      degreeIsPlaceholder: true,
      institution: '[Your College / University Name]',
      institutionIsPlaceholder: true,
      timeframe: '[Start Year – Expected Graduation Year]',
      timeframeIsPlaceholder: true,
      location: '[City, State]',
      locationIsPlaceholder: true,
      grade: '[CGPA / Percentage — Optional]',
      gradeIsPlaceholder: true,
      status: '4th Year (Current)',
      focusAreas: [
        'Java & Object-Oriented Programming',
        'Backend Engineering & Web APIs',
        'Database Management Systems',
        'Full-Stack Application Development',
      ],
      editableNote: 'Replace bracketed placeholders in src/data/profile.ts with your verified academic details.',
    },
  ],

  /** Verified Experience ONLY — section stays hidden while empty. */
  experience: [],

  /** Verified Certifications ONLY — section stays hidden while empty. */
  certifications: [],
};
