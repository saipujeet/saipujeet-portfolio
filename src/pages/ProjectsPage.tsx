import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Users,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { TechIcon, resolveTechIconKey } from '../components/TechIcon';
import { Badge } from '../components/ui/Badge';
import { LinkButton, RouterLinkButton } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { SectionHeader } from '../components/ui/SectionHeader';

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="Projects"
        title="Full-stack systems built with honest engineering scope."
        description="Explore FoodBridge and TrustPay below. Each project links to its own dedicated detail page with problem, solution, architecture diagram, implementation details, and challenges."
      />

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {projectsData.map((project, index) => (
          <Card
            key={project.id}
            interactive
            className="group flex flex-col overflow-hidden"
          >
            <ProjectThumbnail project={project} />

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant={index === 0 ? 'blue' : 'violet'}>
                  {project.statusBadge}
                </Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.roles.join(' · ')}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-white">{project.title}</h2>
              <p className="mt-1 text-sm font-medium text-sky-300/90">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>

              {/* Key features */}
              <ul className="mt-5 space-y-2 text-xs text-slate-300 sm:text-sm">
                {project.highlights.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Technology icon badges */}
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-5">
                {project.allStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                  >
                    <TechIcon iconKey={resolveTechIconKey(tech)} className="h-3.5 w-3.5" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              {/* Scope disclaimer */}
              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-mono">Current Scope Note</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {project.honestyNotes[0]}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-1">
                <RouterLinkButton
                  to={`/projects/${project.slug}`}
                  variant="primary"
                  size="sm"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </RouterLinkButton>

                {project.links.github.url ? (
                  <LinkButton
                    href={project.links.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </LinkButton>
                ) : (
                  <PlaceholderTag
                    label="Repo URL editable"
                    title={project.links.github.placeholderNote}
                  />
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
