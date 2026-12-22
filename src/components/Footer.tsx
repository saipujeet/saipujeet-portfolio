import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

const footerRoutes = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const github = profileData.socials.find((s) => s.id === 'github');
  const linkedin = profileData.socials.find((s) => s.id === 'linkedin');
  const email = profileData.socials.find((s) => s.id === 'email');

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="text-center lg:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {profileData.name}{' '}
            <span className="font-normal text-slate-500">
              · {profileData.roleHeadline}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {year} {profileData.name}. Built with React, TypeScript, React Router &amp; Tailwind CSS.
          </p>
        </div>

        {/* Route links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
          {footerRoutes.map((route) => (
            <Link
              key={route.to}
              to={route.to}
              className="transition-colors hover:text-white"
            >
              {route.label}
            </Link>
          ))}
        </nav>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-2.5 lg:justify-end">
          {github?.url ? (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}

          {linkedin?.url && !linkedin.isPlaceholder ? (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}

          {email?.url && !email.isPlaceholder ? (
            <a
              href={`mailto:${email.url.replace(/^mailto:/i, '')}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
