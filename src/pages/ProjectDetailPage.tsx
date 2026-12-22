import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Users,
  Wrench,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { TechIcon, resolveTechIconKey } from '../components/TechIcon';
import { Badge } from '../components/ui/Badge';
import { LinkButton, RouterLinkButton } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';

interface ProjectDetailPageProps {
  slugOverride?: string;
}

export function ProjectDetailPage({ slugOverride }: ProjectDetailPageProps) {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const slug = slugOverride ?? routeSlug;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : null;

  if (!project) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <Badge variant="amber">Project Not Found</Badge>
        <h1 className="mt-4 text-3xl font-bold text-white">
          We couldn&apos;t find that project page.
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Explore FoodBridge and TrustPay from the Projects page.
        </p>
        <RouterLinkButton to="/projects" variant="primary" size="md" className="mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </RouterLinkButton>
      </div>
    );
  }

  const otherProject = projectsData.find((p) => p.id !== project.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Breadcrumb back link */}
      <div className="mb-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Overview Header */}
      <Card className="overflow-hidden">
        <div
          className={`h-1 w-full bg-gradient-to-r ${
            project.id === 'foodbridge'
              ? 'from-sky-500 via-blue-500 to-violet-500'
              : 'from-violet-500 via-indigo-500 to-sky-400'
          }`}
          aria-hidden="true"
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant={project.id === 'foodbridge' ? 'blue' : 'violet'}>
              {project.statusBadge}
            </Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Roles: {project.roles.join(' · ')}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1.5 text-base font-medium text-sky-300/95">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.links.github.url ? (
              <LinkButton
                href={project.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkButton>
            ) : (
              <PlaceholderTag
                label="GitHub repo URL editable in projects.ts"
                title={project.links.github.placeholderNote}
              />
            )}

            {project.links.demo.url ? (
              <LinkButton
                href={project.links.demo.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </LinkButton>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-400">
                Demo not publicly deployed
              </span>
            )}
          </div>
        </div>
      </Card>

      {/* Scope Transparency Alert */}
      <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-5">
        <div className="flex items-center gap-2 text-amber-200">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
            Technical Scope Transparency
          </h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          {project.caseStudy.currentScopeNote}
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
            Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.caseStudy.problem}
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.caseStudy.solution}
          </p>
        </Card>
      </div>

      {/* Architecture Diagram */}
      <section className="mt-10">
        <Card className="p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-xl font-bold text-white">Architecture Diagram</h2>
          </div>
          <ArchitectureDiagram flow={project.caseStudy.architecture} />
        </Card>
      </section>

      {/* Technologies Used */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold text-white">Technologies Used</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {project.stackGroups.map((group) => (
            <Card key={group.label} className="p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                {group.label}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5 text-xs font-medium text-slate-100"
                  >
                    <TechIcon iconKey={resolveTechIconKey(tech)} className="h-4 w-4" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Features & Engineering Challenges */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-violet-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">Key Features</h2>
          </div>
          <div className="space-y-3">
            {project.caseStudy.keyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
              >
                <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Wrench className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">
              Challenges &amp; Engineering Decisions
            </h2>
          </div>
          <div className="space-y-3">
            {project.caseStudy.challenges.map((challenge) => (
              <div
                key={challenge.title}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
              >
                <h3 className="text-sm font-semibold text-white">{challenge.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  <span className="font-semibold text-slate-200">Challenge:</span>{' '}
                  {challenge.problem}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <span className="font-semibold text-sky-300">Decision:</span>{' '}
                  {challenge.approach}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Implementation Details */}
      <section className="mt-10">
        <Card className="p-6 sm:p-7">
          <div className="mb-3 flex items-center gap-2">
            <FileText className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">Implementation Details</h2>
          </div>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
            {project.caseStudy.implementationDetails.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4 text-xs">
            <span className="font-mono text-slate-500">API Docs:</span>
            {project.links.apiDocs?.url ? (
              <a
                href={project.links.apiDocs.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
              >
                OpenAPI / Swagger
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <PlaceholderTag
                label="Add API docs URL when hosted"
                title={project.links.apiDocs?.placeholderNote}
              />
            )}
          </div>
        </Card>
      </section>

      {/* Screenshots */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white">Screenshots</h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Place verified screenshots under <code className="font-mono text-sky-300">public/screenshots/{project.slug}/</code> and update <code className="font-mono text-slate-300">src/data/projects.ts</code>.
            </p>
          </div>
        </div>
        <ScreenshotGallery
          screenshots={project.screenshots}
          projectTitle={project.title}
        />
      </section>

      {/* Bottom Next Project CTA */}
      {otherProject ? (
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/45 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Next Project
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">{otherProject.title}</h3>
            <p className="text-xs text-slate-400 sm:text-sm">{otherProject.subtitle}</p>
          </div>
          <RouterLinkButton
            to={`/projects/${otherProject.slug}`}
            variant="secondary"
            size="md"
          >
            <span>Explore {otherProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RouterLinkButton>
        </div>
      ) : null}
    </div>
  );
}
