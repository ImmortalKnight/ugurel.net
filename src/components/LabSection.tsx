import React, { useRef, useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { LAB_PROJECTS, type LabCategory, type LabProject } from '../data/labProjects';
import { LabSchematic } from './Schematics';

const LAB_CATEGORIES: LabCategory[] = [
  'All',
  'Fabrication',
  'AI & Automation',
  'Networking & Homelab',
  'Electronics',
];

export const LabSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<LabCategory>('All');
  const [showAllLab, setShowAllLab] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const featuredEndRef = useRef<HTMLDivElement | null>(null);

  const featuredItems = LAB_PROJECTS.filter((item) => item.featured);
  const extraItems = LAB_PROJECTS.filter((item) => !item.featured);
  const mainItems =
    activeCategory === 'All'
      ? featuredItems
      : LAB_PROJECTS.filter((item) => item.category === activeCategory);

  const handleToggleLab = () => {
    if (showAllLab) {
      setShowAllLab(false);
      // If user scrolled down into the extra Lab cards, smoothly glide back so the collapsed grid bottom + Show more button stay cleanly in view
      const endEl = featuredEndRef.current;
      const sectionEl = sectionRef.current;
      if (endEl && sectionEl) {
        const endRect = endEl.getBoundingClientRect();
        const sectionTop = window.scrollY + sectionEl.getBoundingClientRect().top;
        const headerOffset = 96;
        if (endRect.bottom < window.innerHeight * 0.45) {
          const desiredTop = Math.max(
            sectionTop - headerOffset,
            window.scrollY + endRect.bottom - window.innerHeight * 0.72
          );
          window.scrollTo({ top: desiredTop, behavior: 'smooth' });
        }
      }
    } else {
      setShowAllLab(true);
    }
  };

  const renderLabCard = (item: LabProject) => {
    const isExpanded = expandedId === item.id;
    return (
      <article
        key={item.id}
        className="flex flex-col overflow-hidden rounded-2xl border border-[#192030] bg-[#0D1119]/90 backdrop-blur-[2px] transition duration-300 hover:border-[#2A354D]"
      >
        {/* Visual Slot */}
        <div className="cad-grid-fine relative h-36 border-b border-[#161C29] bg-[#090C12]">
          {item.image ? (
            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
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

          <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.summary}</p>

          {/* Soft-expanding inline bench notes */}
          <div
            aria-hidden={!isExpanded}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <p className="mt-4 border-l-2 border-[#38BDF8]/50 pl-3.5 text-sm leading-relaxed text-slate-300">
                {item.details}
              </p>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <span className="font-mono text-[11px] text-slate-500">
              {item.stack.join(' · ')}
            </span>

            <div className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                aria-expanded={isExpanded}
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
                  {item.linkLabel ?? 'Link'} <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="lab"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#171D2A] bg-[#0A0D13] py-24 sm:py-32"
    >
      {/* Full-width dimmed personal backdrop; height-capped so it always fades out around the Show more line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 max-h-[980px] overflow-hidden select-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 98%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 98%)',
        }}
        aria-hidden="true"
      >
        <img
          src="./images/lab-bg.jpg"
          alt=""
          className={`block h-auto w-full grayscale-[35%] contrast-110 transition-opacity duration-700 ${
            showAllLab ? 'opacity-[0.10]' : 'opacity-[0.15]'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D13]/85 via-transparent to-[#0A0D13]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        {/* Clean Section Header */}
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
            03 / Workshop &amp; Side Projects
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Personal Lab
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Things I tinker with outside of work—3D printing, machining, local AI models and
            agentic tooling, home automation, MikroTik networking, and small Python scripts. I’ll
            be adding build notes and photos here over time.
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
        <div className="mt-14 grid gap-8 md:grid-cols-2">{mainItems.map(renderLabCard)}</div>

        {/* Anchor marking the bottom of the featured Lab grid for smooth scroll-safe collapse */}
        <div ref={featuredEndRef} className="h-0" aria-hidden="true" />

        {/* Soft-Expanding Extra Lab Drawer + Show more / Show less toggle */}
        {activeCategory === 'All' && extraItems.length > 0 && (
          <>
            <div
              aria-hidden={!showAllLab}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showAllLab
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'pointer-events-none grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`grid gap-8 pt-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-cols-2 ${
                    showAllLab ? 'translate-y-0' : '-translate-y-2'
                  }`}
                >
                  {extraItems.map(renderLabCard)}
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={handleToggleLab}
                aria-expanded={showAllLab}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#242E42] bg-[#0D1119] px-6 py-2.5 font-mono text-xs text-slate-300 transition hover:border-slate-400 hover:text-white"
              >
                {showAllLab ? (
                  <>
                    Show less
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Show more
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
