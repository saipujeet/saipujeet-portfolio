import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileDown,
  FileText,
  FolderPlus,
  GraduationCap,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { skillCategories } from '../data/skills';
import { TechIcon } from '../components/TechIcon';
import { Badge } from '../components/ui/Badge';
import { Button, LinkButton } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { SectionHeader } from '../components/ui/SectionHeader';

type ResumeStatus = 'checking' | 'available' | 'missing' | 'error';

export function ResumePage() {
  const [status, setStatus] = useState<ResumeStatus>('checking');
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('checking');

    async function checkResume() {
      try {
        const res = await fetch(profileData.resume.filePath, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-store',
        });
        const contentType = res.headers.get('content-type') ?? '';
        // Guard against SPA fallback returning index.html with 200 OK
        if (res.ok && contentType.toLowerCase().includes('pdf')) {
          setStatus('available');
        } else {
          setStatus('missing');
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setStatus('error');
      }
    }

    void checkResume();
    return () => controller.abort();
  }, [retryToken]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <SectionHeader
            as="h1"
            eyebrow="Resume"
            title="Resume preview, download, and quick summary."
            description="Configurable PDF path with automatic availability detection. No fake PDF is generated or claimed before you upload yours."
          />
        </div>

        {/* Action controls */}
        <div className="mb-10 flex flex-wrap items-center gap-3 md:mb-12">
          {status === 'available' ? (
            <>
              <LinkButton
                href={profileData.resume.filePath}
                download={profileData.resume.fileName}
                variant="primary"
                size="md"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </LinkButton>
              <LinkButton
                href={profileData.resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open PDF</span>
              </LinkButton>
            </>
          ) : (
            <>
              <Button variant="secondary" size="md" disabled>
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF (Not uploaded)</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRetryToken((t) => t + 1)}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-check</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Preview Area */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/60 px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span className="font-mono">{profileData.resume.fileName}</span>
          </div>
          {status === 'available' ? (
            <Badge variant="emerald">PDF Available</Badge>
          ) : status === 'checking' ? (
            <Badge variant="blue">Checking…</Badge>
          ) : (
            <Badge variant="amber">Placeholder — Awaiting PDF</Badge>
          )}
        </div>

        {status === 'checking' ? (
          <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 p-8 text-center">
            <Loader2 className="h-7 w-7 animate-spin text-sky-400" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">
              Checking for {profileData.resume.filePath}…
            </p>
          </div>
        ) : status === 'available' ? (
          <div className="bg-slate-950">
            <iframe
              src={profileData.resume.filePath}
              title="Saipujeet Resume PDF Preview"
              className="h-[680px] w-full border-0"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/90 bg-slate-950/55 p-8 text-center lg:col-span-7">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/10 text-amber-200">
                <FolderPlus className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-bold text-white">
                Resume PDF Not Uploaded Yet
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                Place your PDF file at{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                  public/resume/{profileData.resume.fileName}
                </code>{' '}
                or configure <code className="font-mono text-xs text-slate-200">resume.filePath</code> inside{' '}
                <code className="font-mono text-xs text-slate-200">src/data/profile.ts</code>. Once detected, this area will render the live PDF preview and enable both Download and Open PDF.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/45 p-6 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Recommended Checklist
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {profileData.resume.expectedSections.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Card>

      {/* Quick Summary: Education + Technical Skills */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Education Summary */}
        <Card className="p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 className="text-lg font-bold text-white">Education</h2>
            </div>
            <PlaceholderTag label="Editable" />
          </div>

          <div className="mt-5 space-y-4">
            {profileData.education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
              >
                <Badge variant="blue">{edu.status}</Badge>
                <h3
                  className={`mt-2.5 text-sm font-semibold ${
                    edu.degreeIsPlaceholder ? 'text-amber-200/90' : 'text-white'
                  }`}
                >
                  {edu.degree}
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    edu.institutionIsPlaceholder ? 'text-amber-200/75' : 'text-sky-300'
                  }`}
                >
                  {edu.institution}
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-400">
                  {edu.timeframe} · {edu.location}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Technical Skills Summary */}
        <Card className="p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-white">Technical Skills Summary</h2>
          <p className="mt-1 text-xs text-slate-400">
            Verified project stack only (excluding items marked Currently Learning).
          </p>

          <div className="mt-5 space-y-4">
            {skillCategories.map((cat) => {
              const used = cat.skills.filter((s) => s.status === 'used');
              if (used.length === 0) return null;

              return (
                <div key={cat.id}>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {cat.title}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {used.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        <TechIcon iconKey={skill.iconKey} className="h-3.5 w-3.5" />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
