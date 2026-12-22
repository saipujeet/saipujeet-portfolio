import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Database,
  FileDown,
  Github,
  Linkedin,
  Lock,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { homeTechHighlights } from '../data/skills';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { TechIcon, resolveTechIconKey } from '../components/TechIcon';
import { Badge } from '../components/ui/Badge';
import { RouterLinkButton } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function HomePage() {
  const [avatarError, setAvatarError] = useState(false);
  const github = profileData.socials.find((s) => s.id === 'github');
  const linkedin = profileData.socials.find((s) => s.id === 'linkedin');
  const showAvatarImg = Boolean(profileData.avatar.imagePath) && !avatarError;

  return (
    <div className="relative overflow-hidden">
      {/* Subtle architectural grid backdrop */}
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-x-0 top-0 h-[680px]"
        aria-hidden="true"
      />

      {/* Hero Section */}
      <section className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          {/* Avatar + availability */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-indigo-400/40 bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-violet-600/30 shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)]">
              {showAvatarImg && profileData.avatar.imagePath ? (
                <img
                  src={profileData.avatar.imagePath}
                  alt={profileData.avatar.alt}
                  className="h-full w-full object-cover"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold tracking-tight text-white">
                  {profileData.initials}
                </div>
              )}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-sky-200">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <span>{profileData.availability}</span>
            </div>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{profileData.name}</span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl lg:text-2xl">
            {profileData.roleHeadline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {profileData.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RouterLinkButton to="/projects" variant="primary" size="lg">
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </RouterLinkButton>

            <RouterLinkButton to="/resume" variant="secondary" size="lg">
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </RouterLinkButton>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            {github?.url ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : null}

            <span className="h-4 w-px bg-slate-800" aria-hidden="true" />

            {linkedin?.url && !linkedin.isPlaceholder ? (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-amber-200"
                title="Add your LinkedIn URL in src/data/profile.ts"
              >
                <Linkedin className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>LinkedIn</span>
                <span className="rounded border border-dashed border-amber-500/40 px-1.5 py-0.5 font-mono text-[10px] text-amber-200/90">
                  Add URL
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Right column: Valid Java 17 Record snapshot */}
        <div className="lg:col-span-5">
          <div className="glass-panel overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(56,189,248,0.22)]">
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-950/60 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3 w-3 text-sky-400" aria-hidden="true" />
                developer-profile.java
              </span>
            </div>

            <div className="p-5 font-mono text-[11.5px] leading-relaxed text-slate-300 sm:text-[12.5px]">
              <p>
                <span className="text-violet-400">public record</span>{' '}
                <span className="text-sky-300">Developer</span>(
              </p>
              <div className="pl-4 text-slate-400">
                <p>
                  <span className="text-sky-200">String</span> name,{' '}
                  <span className="text-sky-200">String</span> targetRole,
                </p>
                <p>
                  <span className="text-sky-200">List</span>&lt;
                  <span className="text-sky-200">String</span>&gt; coreStack,
                </p>
                <p>
                  <span className="text-sky-200">List</span>&lt;
                  <span className="text-sky-200">String</span>&gt; projects
                </p>
              </div>
              <p>) {'{'}</p>
              <div className="mt-2 pl-4">
                <p>
                  <span className="text-violet-400">static</span>{' '}
                  <span className="text-sky-300">Developer</span>{' '}
                  <span className="text-slate-100">profile</span>() {'{'}
                </p>
                <div className="space-y-0.5 pl-4">
                  <p>
                    <span className="text-violet-400">return new</span>{' '}
                    <span className="text-sky-300">Developer</span>(
                  </p>
                  <p className="pl-4 text-emerald-300">&quot;{profileData.name}&quot;,</p>
                  <p className="pl-4 text-emerald-300">&quot;Java / Backend Developer&quot;,</p>
                  <p className="pl-4">
                    List.<span className="text-sky-300">of</span>(
                    <span className="text-amber-200">&quot;Java 17&quot;</span>,{' '}
                    <span className="text-amber-200">&quot;Spring Boot&quot;</span>,{' '}
                    <span className="text-amber-200">&quot;Node.js&quot;</span>),
                  </p>
                  <p className="pl-4">
                    List.<span className="text-sky-300">of</span>(
                    <span className="text-sky-200">&quot;FoodBridge&quot;</span>,{' '}
                    <span className="text-violet-200">&quot;TrustPay&quot;</span>)
                  </p>
                  <p>);</p>
                </div>
                <p>{'}'}</p>
              </div>
              <p>{'}'}</p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-800/80 border-t border-slate-800/80 bg-slate-950/40 text-center">
              <div className="px-3 py-3.5">
                <Code2 className="mx-auto h-4 w-4 text-sky-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-medium text-slate-200">REST APIs</p>
                <p className="text-[11px] text-slate-500">Spring &amp; Express</p>
              </div>
              <div className="px-3 py-3.5">
                <Database className="mx-auto h-4 w-4 text-violet-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-medium text-slate-200">SQL &amp; ORM</p>
                <p className="text-[11px] text-slate-500">JPA &amp; Prisma</p>
              </div>
              <div className="px-3 py-3.5">
                <Lock className="mx-auto h-4 w-4 text-emerald-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-medium text-slate-200">Security</p>
                <p className="text-[11px] text-slate-500">RBAC &amp; JWT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Highlights strip */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-800/80 py-7">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-400">
              Core Stack Highlights
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Technologies used directly across FoodBridge and TrustPay
            </p>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
          >
            <span>Explore all skills</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {homeTechHighlights.map((item) => (
            <Link
              key={item.name}
              to="/skills"
              className="glass-panel-interactive flex flex-col items-center justify-center gap-2 rounded-xl px-3 py-4 text-center"
            >
              <TechIcon iconKey={item.iconKey} className="h-6 w-6" />
              <span className="text-xs font-medium text-slate-200">{item.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects preview linking to dedicated detail routes */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
              Featured Work
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Selected Engineering Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
          >
            <span>View all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projectsData.map((project, index) => (
            <Card key={project.id} interactive className="group flex flex-col overflow-hidden">
              <ProjectThumbnail project={project} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={index === 0 ? 'blue' : 'violet'}>
                    {project.statusBadge}
                  </Badge>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-1 text-xs font-medium text-sky-300/90">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.allStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/70 px-2 py-1 text-[11px] font-medium text-slate-300"
                    >
                      <TechIcon iconKey={resolveTechIconKey(tech)} className="h-3 w-3" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
                <div className="mt-6 pt-2">
                  <RouterLinkButton
                    to={`/projects/${project.slug}`}
                    variant="outline"
                    size="sm"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </RouterLinkButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
