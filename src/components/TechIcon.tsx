import type { ComponentType } from 'react';
import { FaDatabase, FaJava, FaPlug } from 'react-icons/fa6';
import {
  SiAxios,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJsonwebtokens,
  SiJunit5,
  SiLeaflet,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiReactrouter,
  SiSocketdotio,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';

interface IconMeta {
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  color: string;
}

const iconRegistry: Record<string, IconMeta> = {
  java: { Icon: FaJava, color: 'text-[#f89820]' },
  typescript: { Icon: SiTypescript, color: 'text-[#3178c6]' },
  javascript: { Icon: SiJavascript, color: 'text-[#f7df1e]' },
  sql: { Icon: FaDatabase, color: 'text-sky-300' },

  springboot: { Icon: SiSpringboot, color: 'text-[#6db33f]' },
  springsecurity: { Icon: SiSpringsecurity, color: 'text-[#6db33f]' },
  spring: { Icon: SiSpring, color: 'text-[#6db33f]' },
  websocket: { Icon: FaPlug, color: 'text-cyan-300' },
  nodejs: { Icon: SiNodedotjs, color: 'text-[#5fa04e]' },
  express: { Icon: SiExpress, color: 'text-slate-200' },
  prisma: { Icon: SiPrisma, color: 'text-slate-100' },
  socketio: { Icon: SiSocketdotio, color: 'text-slate-100' },
  jwt: { Icon: SiJsonwebtokens, color: 'text-pink-400' },

  react: { Icon: SiReact, color: 'text-[#61dafb]' },
  vite: { Icon: SiVite, color: 'text-[#a78bfa]' },
  tailwind: { Icon: SiTailwindcss, color: 'text-[#38bdf8]' },
  reactrouter: { Icon: SiReactrouter, color: 'text-[#f44250]' },
  axios: { Icon: SiAxios, color: 'text-[#8b5cf6]' },
  leaflet: { Icon: SiLeaflet, color: 'text-[#73b82e]' },

  postgresql: { Icon: SiPostgresql, color: 'text-[#699eca]' },
  h2: { Icon: FaDatabase, color: 'text-sky-400' },
  supabase: { Icon: SiSupabase, color: 'text-[#3ecf8e]' },
  mysql: { Icon: SiMysql, color: 'text-[#60a5fa]' },

  git: { Icon: SiGit, color: 'text-[#f05032]' },
  github: { Icon: SiGithub, color: 'text-slate-100' },
  postman: { Icon: SiPostman, color: 'text-[#ff6c37]' },
  docker: { Icon: SiDocker, color: 'text-[#2496ed]' },
  junit: { Icon: SiJunit5, color: 'text-[#25a162]' },
};

/** Maps display names (used in project tech badges) to icon registry keys. */
export function resolveTechIconKey(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('java 17') || n === 'java') return 'java';
  if (n.includes('typescript')) return 'typescript';
  if (n.includes('javascript')) return 'javascript';
  if (n.includes('spring boot')) return 'springboot';
  if (n.includes('spring security')) return 'springsecurity';
  if (n.includes('spring data jpa') || n === 'spring') return 'spring';
  if (n.includes('websocket')) return 'websocket';
  if (n.includes('node')) return 'nodejs';
  if (n.includes('express')) return 'express';
  if (n.includes('prisma')) return 'prisma';
  if (n.includes('socket.io')) return 'socketio';
  if (n.includes('jwt')) return 'jwt';
  if (n.includes('react router')) return 'reactrouter';
  if (n.includes('react')) return 'react';
  if (n.includes('vite')) return 'vite';
  if (n.includes('tailwind')) return 'tailwind';
  if (n.includes('axios')) return 'axios';
  if (n.includes('leaflet')) return 'leaflet';
  if (n.includes('postgres')) return 'postgresql';
  if (n.includes('h2')) return 'h2';
  if (n.includes('supabase')) return 'supabase';
  if (n.includes('mysql')) return 'mysql';
  if (n.includes('github')) return 'github';
  if (n === 'git') return 'git';
  if (n.includes('postman')) return 'postman';
  if (n.includes('docker')) return 'docker';
  if (n.includes('junit')) return 'junit';
  return 'sql';
}

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-4 w-4' }: TechIconProps) {
  const entry = iconRegistry[iconKey] ?? iconRegistry.sql;
  const IconComponent = entry.Icon;
  return (
    <IconComponent
      className={`${className} shrink-0 ${entry.color}`}
      aria-hidden={true}
    />
  );
}
