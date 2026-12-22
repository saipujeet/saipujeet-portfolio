import {
  Award,
  Briefcase,
  Calendar,
  Compass,
  Database,
  ExternalLink,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  Shield,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { SectionHeader } from '../components/ui/SectionHeader';

const iconMap = {
  server: Server,
  database: Database,
  shield: Shield,
  layers: Layers,
};

export function AboutPage() {
  const hasExperience = profileData.experience.length > 0;
  const hasCertifications = profileData.certifications.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="About"
        title="Focused on reliable backend foundations and practical full-stack software."
        description="An honest overview of my background, career objective, development interests, and editable education details."
      />

      {/* Intro + Engineering Interests */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-lg font-semibold text-white">Professional Introduction</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {profileData.about.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono">Career Objective</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              {profileData.about.careerObjective}
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {profileData.about.engineeringInterests.map((interest) => {
            const Icon = iconMap[interest.icon];
            return (
              <Card key={interest.title} interactive className="flex items-start gap-4 p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-sky-400">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{interest.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {interest.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Education Timeline */}
      <section className="mt-20">
        <SectionHeader
          eyebrow="Education"
          title="Academic timeline (editable placeholders)."
          description="No institution, dates, or grades have been invented. Update bracketed fields inside src/data/profile.ts with your verified academic details."
        />

        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-violet-500/40 before:to-transparent sm:before:left-6">
          {profileData.education.map((item) => (
            <div key={item.id} className="relative pl-14 sm:pl-16">
              <span
                className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/40 bg-[#0b1120] text-sky-400 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)] sm:h-12 sm:w-12"
                aria-hidden="true"
              >
                <GraduationCap className="h-5 w-5" />
              </span>

              <Card className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge variant="blue">{item.status}</Badge>
                  <PlaceholderTag
                    label="Edit in src/data/profile.ts"
                    title={item.editableNote}
                  />
                </div>

                <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                  <span className={item.degreeIsPlaceholder ? 'text-amber-200/90' : ''}>
                    {item.degree}
                  </span>
                </h3>

                <p
                  className={`mt-1 text-sm font-medium ${
                    item.institutionIsPlaceholder ? 'text-amber-200/75' : 'text-sky-300'
                  }`}
                >
                  {item.institution}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span
                      className={
                        item.timeframeIsPlaceholder
                          ? 'font-mono text-xs text-amber-200/80'
                          : ''
                      }
                    >
                      {item.timeframe}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span
                      className={
                        item.locationIsPlaceholder
                          ? 'font-mono text-xs text-amber-200/80'
                          : ''
                      }
                    >
                      {item.location}
                    </span>
                  </span>
                  {item.grade ? (
                    <span
                      className={
                        item.gradeIsPlaceholder
                          ? 'font-mono text-xs text-amber-200/80'
                          : 'text-slate-300'
                      }
                    >
                      Grade: {item.grade}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Core Engineering Focus
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {item.focusAreas.map((area) => (
                      <Badge key={area} variant="outline" className="text-slate-300">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Experience & Certifications (hidden while empty) */}
      {hasExperience || hasCertifications ? (
        <section className="mt-20 space-y-8">
          <SectionHeader
            eyebrow="Verified Background"
            title={
              hasExperience && hasCertifications
                ? 'Experience & Certifications'
                : hasExperience
                  ? 'Experience'
                  : 'Certifications'
            }
          />
          {hasExperience ? (
            <div className="space-y-4">
              {profileData.experience.map((exp) => (
                <Card key={exp.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white">{exp.role}</h3>
                        <p className="text-sm text-sky-300">{exp.organization}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400">{exp.timeframe}</span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                    {exp.highlights.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          ) : null}

          {hasCertifications ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {profileData.certifications.map((cert) => (
                <Card key={cert.id} className="flex items-start gap-4 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {cert.issuer} · {cert.date}
                    </p>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </Card>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
