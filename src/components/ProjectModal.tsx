import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Play, Layers } from 'lucide-react';
import type { FlagshipProject } from '../data/projects';
import { ProjectSchematic } from './Schematics';

interface ProjectModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [viewMode, setViewMode] = useState<'schematic' | 'video'>('schematic');

  useEffect(() => {
    if (!project) return;
    setViewMode('schematic');

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#20283A] bg-[#0B0F17] shadow-2xl shadow-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#1A2130] bg-[#0B0F17] px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
            <span className="text-slate-500">{project.code}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span className="text-slate-300">{project.statusTag}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-[#151B28] hover:text-white"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-10">
          {/* Title & Meta */}
          <div className="mb-8">
            <p className="font-mono text-xs text-slate-400">{project.clientLabel}</p>
            <h3
              id="modal-project-title"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-3 font-mono text-xs text-slate-500">
              Involved in: {project.lifecycleTags.join(' · ')}
            </p>
          </div>

          {/* Visual Viewport */}
          <div className="mb-8 overflow-hidden rounded-xl border border-[#1B2230] bg-[#080B12]">
            {project.youtubeEmbed && (
              <div className="flex items-center justify-between border-b border-[#181F2C] px-4 py-2.5">
                <span className="font-mono text-[11px] text-slate-500">View</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('video')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                      viewMode === 'video'
                        ? 'bg-[#FF5722] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Play className="h-3 w-3" /> Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('schematic')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                      viewMode === 'schematic'
                        ? 'bg-[#FF5722] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3 w-3" /> Schematic
                  </button>
                </div>
              </div>
            )}

            {viewMode === 'video' && project.youtubeEmbed ? (
              <div>
                <div className="relative isolate aspect-video w-full overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeEmbed.videoId}?rel=0`}
                    title={project.youtubeEmbed.title}
                    className="block h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="border-t border-[#181F2C] px-4 py-2.5 font-mono text-[11px] text-slate-400">
                  {project.youtubeEmbed.caption}
                </p>
              </div>
            ) : (
              <div className="cad-grid-fine p-6">
                <ProjectSchematic id={project.schematic} className="mx-auto max-h-64 w-full" />
              </div>
            )}
          </div>

          {/* Hairline Spec Row */}
          <div className="mb-8 grid grid-cols-2 gap-6 border-y border-[#1A2130] py-5 sm:grid-cols-4">
            {project.specs.map((spec) => (
              <div key={spec.label}>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {spec.label}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-200">{spec.value}</div>
              </div>
            ))}
          </div>

          {/* Plainspoken Breakdown */}
          <div className="space-y-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#FF6E40]">
                My Role
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.myRole}</p>
            </div>

            <div className="grid gap-6 border-t border-[#1A2130] pt-6 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  What Made It Hard
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.challenge}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  How We Built It
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.approach}</p>
              </div>
            </div>
          </div>

          {/* Public References */}
          {project.references.length > 0 && (
            <div className="mt-8 border-t border-[#1A2130] pt-6">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">
                Public References
              </div>
              <div className="flex flex-wrap gap-3">
                {project.references.map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#222B3D] bg-[#101521] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FF5722]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
