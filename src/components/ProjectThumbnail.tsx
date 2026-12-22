import { useState } from 'react';
import {
  FileCheck2,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectThumbnailProps {
  project: Project;
}

/**
 * Displays the real project screenshot when configured and loadable; otherwise
 * renders a clean, honest architectural schematic preview (never pretending to
 * be a live production screenshot).
 */
export function ProjectThumbnail({ project }: ProjectThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.thumbnailPath && !imgFailed) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/90 bg-slate-950">
        <img
          src={project.thumbnailPath}
          alt={`${project.title} preview screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const isFoodBridge = project.id === 'foodbridge';

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/90 ${
        isFoodBridge
          ? 'bg-gradient-to-br from-[#071526] via-[#091224] to-[#131029]'
          : 'bg-gradient-to-br from-[#130f2b] via-[#0a1124] to-[#081a28]'
      }`}
    >
      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      {/* Top badge */}
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur">
            {isFoodBridge ? 'Architecture Preview' : 'Workflow Preview'}
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            {isFoodBridge ? '5 km → dynamic radius' : 'Milestone escrow flow'}
          </span>
        </div>

        {/* Schematic flow visual */}
        {isFoodBridge ? (
          <div className="grid grid-cols-3 items-center gap-2.5">
            <div className="rounded-xl border border-sky-500/30 bg-slate-950/75 p-3 backdrop-blur">
              <Users className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">Donors</p>
              <p className="text-[10px] text-slate-400">Time-aware supply</p>
            </div>
            <div className="rounded-xl border border-violet-500/35 bg-slate-950/75 p-3 backdrop-blur">
              <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">NGO Match</p>
              <p className="text-[10px] text-slate-400">5 km expanding</p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-slate-950/75 p-3 backdrop-blur">
              <Truck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">Volunteers</p>
              <p className="text-[10px] text-slate-400">Delivery sync</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 items-center gap-2.5">
            <div className="rounded-xl border border-violet-500/35 bg-slate-950/75 p-3 backdrop-blur">
              <FileCheck2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">Contracts</p>
              <p className="text-[10px] text-slate-400">E-signatures</p>
            </div>
            <div className="rounded-xl border border-sky-500/35 bg-slate-950/75 p-3 backdrop-blur">
              <Wallet className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">Milestones</p>
              <p className="text-[10px] text-slate-400">Escrow ledger</p>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-slate-950/75 p-3 backdrop-blur">
              <MessageSquare className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-white">Socket.IO</p>
              <p className="text-[10px] text-slate-400">Chat &amp; alerts</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{isFoodBridge ? 'Spring Security RBAC' : 'JWT Role Auth'}</span>
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            {project.roles.length} roles
          </span>
        </div>
      </div>
    </div>
  );
}
