import React, { useState } from 'react';
import { Wrench, ExternalLink, Terminal, ChevronDown, ChevronUp } from 'lucide-react';
import { LAB_PROJECTS, type LabCategory } from '../data/labProjects';
import { LabSchematic } from './Schematics';

const LAB_CATEGORIES: LabCategory[] = [
  'All',
  'Fabrication & CAD',
  'Automation & Code',
  'Homelab & Networking',
  'Electronics',
];

export const LabSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<LabCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All'
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="lab" className="relative border-t border-[#1A2130] bg-[#0A0D14] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC]">
              <Wrench className="h-3.5 w-3.5" />
              Personal Workshop // The Lab
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Off the Clock: Still Building Hardware &amp; Code
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Engineering doesn’t stop when I leave the factory floor. This section is a living bench
              for my personal fabrication, home automation, networking, and coding builds—expanding
              over time with photos and build logs.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {LAB_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  activeCategory === cat
                    ? 'bg-[#38BDF8] font-semibold text-[#080A0F]'
                    : 'border border-[#222B3D] bg-[#0F1420] text-slate-400 hover:border-slate-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Modular Build Cards Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E2638] bg-[#0F131D] transition duration-300 hover:border-[#38BDF8]/45"
              >
                {/* Visual Slot: Real photo if provided later, crisp bench schematic by default */}
                <div className="cad-grid-fine relative h-36 border-b border-[#1A2130] bg-[#0A0E16]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full p-3">
                      <LabSchematic kind={item.schematicKind} />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded bg-[#080A0F]/90 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8] border border-[#233046]">
                      {item.tag}
                    </span>
                    <span className="rounded bg-[#080A0F]/90 px-2 py-0.5 font-mono text-[10px] text-slate-300 border border-[#1F2737]">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {item.category}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#7DD3FC] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>

                  {isExpanded && (
                    <p className="mt-3 rounded-lg border border-[#1F2737] bg-[#0B0E16] p-3 text-xs leading-relaxed text-slate-300">
                      {item.details}
                    </p>
                  )}

                  {/* Tags & Expand Footer */}
                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#20293B] bg-[#131926] px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#1A2130] pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-slate-400 transition hover:text-white"
                      >
                        <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {isExpanded ? 'Hide bench notes' : 'Read bench notes'}
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>

                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#FF8A65] hover:underline"
                        >
                          Repo / Notes <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
