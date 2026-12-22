import { useState } from 'react';
import {
  ArrowRight,
  Database,
  Globe,
  Radio,
  Server,
  ShieldCheck,
} from 'lucide-react';
import type { ArchitectureFlow, ArchitectureNode } from '../types/portfolio';
import { Badge } from './ui/Badge';

interface ArchitectureDiagramProps {
  flow: ArchitectureFlow;
}

const layerStyle: Record<
  ArchitectureNode['layer'],
  { border: string; bg: string; iconBg: string; icon: typeof Server; label: string }
> = {
  client: {
    border: 'border-sky-500/35',
    bg: 'bg-sky-500/[0.06]',
    iconBg: 'bg-sky-500/15 text-sky-300',
    icon: Globe,
    label: 'Client',
  },
  api: {
    border: 'border-violet-500/35',
    bg: 'bg-violet-500/[0.06]',
    iconBg: 'bg-violet-500/15 text-violet-300',
    icon: ShieldCheck,
    label: 'Security',
  },
  service: {
    border: 'border-indigo-500/35',
    bg: 'bg-indigo-500/[0.06]',
    iconBg: 'bg-indigo-500/15 text-indigo-300',
    icon: Server,
    label: 'Service',
  },
  realtime: {
    border: 'border-cyan-500/35',
    bg: 'bg-cyan-500/[0.06]',
    iconBg: 'bg-cyan-500/15 text-cyan-300',
    icon: Radio,
    label: 'Real-Time',
  },
  data: {
    border: 'border-emerald-500/35',
    bg: 'bg-emerald-500/[0.06]',
    iconBg: 'bg-emerald-500/15 text-emerald-300',
    icon: Database,
    label: 'Storage',
  },
};

export function ArchitectureDiagram({ flow }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(flow.nodes[0]?.id ?? '');
  const selectedNode = flow.nodes.find((n) => n.id === selectedId) ?? flow.nodes[0];

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-slate-400">{flow.summary}</p>

      {/* Interactive flow nodes */}
      <div
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        role="tablist"
        aria-label="System architecture layers"
      >
        {flow.nodes.map((node, index) => {
          const style = layerStyle[node.layer];
          const Icon = style.icon;
          const isSelected = node.id === selectedNode?.id;

          return (
            <div key={node.id} className="relative flex items-stretch">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={`group flex w-full flex-col rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? `${style.border} ${style.bg} ring-1 ring-inset ring-white/15`
                    : 'border-slate-800 bg-slate-900/55 hover:border-slate-700 hover:bg-slate-900/85'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${style.iconBg}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {style.label}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-100 leading-snug">
                  {node.label}
                </p>
                <p className="mt-1 text-[11px] text-slate-400 leading-snug">
                  {node.subtitle}
                </p>
              </button>

              {index < flow.nodes.length - 1 ? (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-slate-600 lg:block"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Selected layer detail panel */}
      {selectedNode ? (
        <div
          role="tabpanel"
          className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                Selected Component
              </span>
              <h4 className="text-sm font-semibold text-white">
                {selectedNode.label}
              </h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="font-mono text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {selectedNode.detail}
          </p>
        </div>
      ) : null}

      {/* Data flow summary list */}
      <div className="rounded-xl border border-slate-800/70 bg-slate-900/35 p-4">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Request &amp; Event Flow
        </p>
        <ol className="mt-2.5 space-y-1.5 text-xs text-slate-300 sm:text-sm">
          {flow.connections.map((step, i) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 font-mono text-[10px] text-sky-300">
                {i + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
