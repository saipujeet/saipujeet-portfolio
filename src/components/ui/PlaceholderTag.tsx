import { Edit3 } from 'lucide-react';

interface PlaceholderTagProps {
  label?: string;
  title?: string;
}

export function PlaceholderTag({ label = 'Editable placeholder', title }: PlaceholderTagProps) {
  return (
    <span
      title={title ?? 'Update this value in src/data/profile.ts or src/data/projects.ts'}
      className="inline-flex items-center gap-1 rounded-md border border-dashed border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-200/95"
    >
      <Edit3 className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
