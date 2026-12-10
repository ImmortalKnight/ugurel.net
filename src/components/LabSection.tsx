import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { LAB_PROJECTS, type LabCategory } from '../data/labProjects';
import { LabSchematic } from './Schematics';

const LAB_CATEGORIES: LabCategory[] = [
  'All',
  'Fabrication',
  'Automation & Code',
  'Networking & Homelab',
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
    <section id="lab" className="border-t border-[#171D2A] bg-[#0A0D13] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Clean Section Header */}
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
            03 / Workshop &amp; Side Projects
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Personal Lab
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Things I tinker with outside of work—3D printing, machining, home automation,
            MikroTik networking, and small Python scripts. I’ll be adding build notes and photos
            here over time.
          </p>
        </div>

        {/* Quiet Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-1.5">
          {LAB_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                activeCategory === cat
                  ? 'bg-white font-medium text-[#080A0F]'
                  : 'text-slate-400 hover:bg-[#141A26] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Airy 2-Column Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#192030] bg-[#0D1119] transition duration-300 hover:border-[#2A354D]"
              >
                {/* Visual Slot */}
                <div className="cad-grid-fine relative h-36 border-b border-[#161C29] bg-[#090C12]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full p-4 opacity-90">
                      <LabSchematic kind={item.schematicKind} />
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>{item.category}</span>
                    <span>{item.tag}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>

                  {isExpanded && (
                    <p className="mt-4 border-l-2 border-[#38BDF8]/50 pl-3.5 text-sm leading-relaxed text-slate-300">
                      {item.details}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="font-mono text-[11px] text-slate-500">
                      {item.stack.join(' · ')}
                    </span>

                    <div className="flex shrink-0 items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-slate-300 transition hover:text-white"
                      >
                        {isExpanded ? 'Less' : 'Notes'}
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
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#FF6E40] hover:underline"
                        >
                          Link <ExternalLink className="h-3 w-3" />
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
