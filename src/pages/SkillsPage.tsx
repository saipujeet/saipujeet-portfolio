import { useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../data/skills';
import type { SkillStatus } from '../types/portfolio';
import { TechIcon } from '../components/TechIcon';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';

type FilterMode = 'all' | SkillStatus;

export function SkillsPage() {
  const [filter, setFilter] = useState<FilterMode>('all');

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <SectionHeader
            as="h1"
            eyebrow="Technical Skills"
            title="Technologies organized by domain—no fake percentages."
            description="Recognizable icons paired with honest context showing what I have used directly in FoodBridge and TrustPay versus what I am currently learning."
          />
        </div>

        <div
          className="mb-10 inline-flex shrink-0 self-start rounded-xl border border-slate-800 bg-slate-900/70 p-1 md:mb-12 md:self-end"
          role="group"
          aria-label="Filter skills by experience status"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'used', label: 'Used in Projects' },
              { id: 'learning', label: 'Currently Learning' },
            ] as const
          ).map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-8 flex flex-wrap items-center gap-5 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>Used in Projects</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
          <span>Currently Learning (editable in src/data/skills.ts)</span>
        </span>
      </div>

      {/* Categories */}
      <div className="space-y-8">
        {skillCategories.map((category) => {
          const visibleSkills = category.skills.filter((skill) =>
            filter === 'all' ? true : skill.status === filter
          );

          if (visibleSkills.length === 0) return null;

          return (
            <Card key={category.id} className="p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    {category.description}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {visibleSkills.length} {visibleSkills.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {visibleSkills.map((skill) => {
                  const isUsed = skill.status === 'used';
                  return (
                    <div
                      key={skill.name}
                      className={`group flex flex-col justify-between rounded-xl border p-4 transition-all duration-200 ${
                        isUsed
                          ? 'border-slate-800 bg-slate-900/60 hover:border-sky-500/40 hover:bg-slate-900/90'
                          : 'border-dashed border-violet-500/35 bg-violet-500/[0.05] hover:border-violet-400/55'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 transition-transform duration-200 group-hover:scale-105">
                          <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                        </span>
                        {isUsed ? (
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-sky-400/80"
                            aria-label="Used in projects"
                          />
                        ) : (
                          <BookOpen
                            className="h-3.5 w-3.5 shrink-0 text-violet-400"
                            aria-label="Currently learning"
                          />
                        )}
                      </div>

                      <div className="mt-3">
                        <p className="text-sm font-semibold text-white">{skill.name}</p>
                        {skill.context ? (
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {skill.context}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
