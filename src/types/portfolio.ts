export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  value: string;
  url: string | null;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  degreeIsPlaceholder?: boolean;
  institution: string;
  institutionIsPlaceholder?: boolean;
  timeframe: string;
  timeframeIsPlaceholder?: boolean;
  location: string;
  locationIsPlaceholder?: boolean;
  grade?: string;
  gradeIsPlaceholder?: boolean;
  status: string;
  focusAreas: string[];
  editableNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  timeframe: string;
  location?: string;
  highlights: string[];
  tech?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ResumeConfig {
  filePath: string;
  fileName: string;
  lastUpdated: string | null;
  expectedSections: string[];
}

export interface AvatarConfig {
  /** Place a photo in public/images/avatar.jpg and set '/images/avatar.jpg', or leave null for monogram avatar. */
  imagePath: string | null;
  alt: string;
}

export interface ContactFormConfig {
  /**
   * Optional real form endpoint (e.g., Formspree URL).
   * Leave null until configured—the form will validate inputs and offer a direct mailto / copy fallback
   * instead of pretending to send messages to a server.
   */
  endpointUrl: string | null;
}

export interface CityMapConfig {
  /** Set enabled: true with city-level only coordinates (never a residential address). */
  enabled: boolean;
  cityLabel: string;
  isPlaceholder: boolean;
  /** OpenStreetMap embed URL centered strictly at city/region zoom level. */
  embedUrl: string | null;
}

export interface ProfileData {
  name: string;
  initials: string;
  roleHeadline: string;
  roleTags: string[];
  tagline: string;
  summary: string;
  location: string;
  locationIsPlaceholder: boolean;
  availability: string;
  avatar: AvatarConfig;
  contactForm: ContactFormConfig;
  cityMap: CityMapConfig;
  about: {
    intro: string[];
    careerObjective: string;
    engineeringInterests: {
      title: string;
      description: string;
      icon: 'server' | 'database' | 'shield' | 'layers';
    }[];
  };
  socials: SocialLink[];
  resume: ResumeConfig;
  education: EducationItem[];
  /** Only add verified experience items. Section stays hidden when empty. */
  experience: ExperienceItem[];
  /** Only add verified certifications. Section stays hidden when empty. */
  certifications: CertificationItem[];
}

export type SkillCategoryId =
  | 'languages'
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'tools';

export type SkillStatus = 'used' | 'learning';

export interface SkillItem {
  name: string;
  iconKey: string;
  status: SkillStatus;
  context?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  subtitle: string;
  layer: 'client' | 'api' | 'service' | 'data' | 'realtime';
  detail: string;
  tags: string[];
}

export interface ArchitectureFlow {
  summary: string;
  nodes: ArchitectureNode[];
  connections: string[];
}

export interface ProjectChallenge {
  title: string;
  problem: string;
  approach: string;
}

export interface ProjectLink {
  label: string;
  url: string | null;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  /** Place real PNG/JPG/WebP under public/screenshots/ and set the path here. */
  filePath: string | null;
  placeholderHint: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  statusBadge: string;
  thumbnailPath: string | null;
  summary: string;
  roles: string[];
  stackGroups: {
    label: string;
    items: string[];
  }[];
  allStack: string[];
  highlights: string[];
  honestyNotes: string[];
  screenshots: ProjectScreenshot[];
  links: {
    github: ProjectLink;
    demo: ProjectLink;
    apiDocs?: ProjectLink;
  };
  caseStudy: {
    problem: string;
    solution: string;
    architecture: ArchitectureFlow;
    keyFeatures: {
      title: string;
      description: string;
    }[];
    challenges: ProjectChallenge[];
    implementationDetails: string[];
    currentScopeNote: string;
  };
}
