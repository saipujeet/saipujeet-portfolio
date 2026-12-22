import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ProjectScreenshot } from '../types/portfolio';
import { Card } from './ui/Card';

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
}

export function ScreenshotGallery({ screenshots, projectTitle }: ScreenshotGalleryProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {screenshots.map((shot) => {
        const showImage = Boolean(shot.filePath) && !failedIds[shot.id];

        return (
          <Card key={shot.id} className="overflow-hidden">
            {showImage && shot.filePath ? (
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                <img
                  src={shot.filePath}
                  alt={`${projectTitle} — ${shot.title}`}
                  className="h-full w-full object-cover object-top"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [shot.id]: true }))
                  }
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 border-b border-dashed border-slate-800 bg-slate-950/60 p-4 text-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-500">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-200/85">
                  Screenshot Slot
                </p>
                <p className="max-w-[200px] break-all font-mono text-[10px] text-slate-500">
                  {shot.placeholderHint}
                </p>
              </div>
            )}

            <div className="p-4">
              <h4 className="text-sm font-semibold text-white">{shot.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {shot.caption}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
