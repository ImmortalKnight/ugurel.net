import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Play, Layers, ShieldCheck, Wrench, Cpu } from 'lucide-react';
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
    setViewMode(project.youtubeEmbed ? 'video' : 'schematic');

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

  const badgeStyles =
    project.badgeTone === 'nda'
      ? 'border-[#FF5722]/40 bg-[#FF5722]/10 text-[#FF8A65]'
      : project.badgeTone === 'video'
      ? 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC]'
      : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#232C3F] bg-[#0B0F17] shadow-2xl shadow-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Top Bar (avoids sticky + backdrop-blur iframe compositing artifacts) */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#1F2737] bg-[#0B0F17] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-slate-500">{project.code}</span>
            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeStyles}`}>
              {project.badge}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {project.keySpec}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#232C3F] bg-[#111622] p-2 text-slate-400 transition hover:border-slate-500 hover:text-white"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          {/* Header */}
          <div className="mb-6">
            <p className="mb-1.5 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              {project.clientLabel}
            </p>
            <h3 id="modal-project-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.lifecycleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#243045] bg-[#111726] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Stage: YouTube Video or Blueprint Schematic */}
          <div className="mb-7 overflow-hidden rounded-xl border border-[#1F2737] bg-[#080B12]">
            {project.youtubeEmbed && (
              <div className="flex items-center justify-between border-b border-[#1F2737] bg-[#0E131E] px-4 py-2">
                <span className="font-mono text-[11px] text-slate-400">
                  MEDIA VIEWPORT
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('video')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition ${
                      viewMode === 'video'
                        ? 'bg-[#FF5722] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Play className="h-3 w-3" /> Video Reference
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('schematic')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition ${
                      viewMode === 'schematic'
                        ? 'bg-[#FF5722] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3 w-3" /> CAD Schematic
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
                <p className="border-t border-[#1F2737] bg-[#0D111A] px-4 py-2.5 font-mono text-[11px] text-slate-400">
                  {project.youtubeEmbed.caption}
                </p>
              </div>
            ) : (
              <div className="cad-grid-fine p-5">
                <ProjectSchematic id={project.schematic} className="mx-auto max-h-64 w-full" />
              </div>
            )}
          </div>

          {/* Spec Strip */}
          <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-lg border border-[#1E2638] bg-[#101521] p-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {spec.label}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-100">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          {/* Case Study Narrative */}
          <div className="space-y-5">
            <div className="rounded-xl border border-[#FF5722]/25 bg-[#FF5722]/[0.05] p-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF8A65]">
                <Wrench className="h-4 w-4" /> Leadership &amp; Hands-On Scope
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {project.leadershipAndHandsOn}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[#1F2737] bg-[#0F141F] p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-[#38BDF8]" /> Engineering Challenge
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-xl border border-[#1F2737] bg-[#0F141F] p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <Cpu className="h-4 w-4 text-[#FF5722]" /> Technical Approach
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.approach}
                </p>
              </div>
            </div>
          </div>

          {/* Public References */}
          {project.references.length > 0 && (
            <div className="mt-7 border-t border-[#1F2737] pt-5">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                Verified Public References
              </div>
              <div className="flex flex-wrap gap-3">
                {project.references.map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-lg border border-[#243045] bg-[#111726] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-[#FF5722]/60 hover:bg-[#161E31] hover:text-white"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FF5722] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
