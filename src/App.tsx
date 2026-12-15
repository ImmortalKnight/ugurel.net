import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  FileText,
  Mail,
  Check,
  Copy,
  Menu,
  X,
  Play,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PROFILE, LIFECYCLE_STAGES } from './data/profile';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
  type ProjectCategory,
} from './data/projects';
import { EXPERIENCE_ROLES, TECHNICAL_STACK } from './data/experience';
import { HeroRobotBg } from './components/HeroRobotBg';
import { ProjectSchematic } from './components/Schematics';
import { ProjectModal } from './components/ProjectModal';
import { LabSection } from './components/LabSection';
import { CVModal } from './components/CVModal';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Defense & Aerospace',
  'E-Mobility',
  'Heavy Industry',
  'R&D',
];

const NAV_LINKS = [
  { label: 'How I Work', href: '#lifecycle' },
  { label: 'Projects', href: '#projects' },
  { label: 'Lab', href: '#lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeProject, setActiveProject] = useState<FlagshipProject | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const heroCanvasRef = useRef<HTMLDivElement | null>(null);
  const projectsSectionRef = useRef<HTMLElement | null>(null);
  const projectsFeaturedEndRef = useRef<HTMLDivElement | null>(null);

  const featuredProjects = FLAGSHIP_PROJECTS.filter((p) => p.featured);
  const extraProjects = FLAGSHIP_PROJECTS.filter((p) => !p.featured);
  const filteredCategoryProjects =
    selectedCategory === 'All'
      ? featuredProjects
      : FLAGSHIP_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleToggleProjects = () => {
    if (showAllProjects) {
      setShowAllProjects(false);
      // If user scrolled down into the expanded cards, smoothly glide back so the collapsed grid bottom + Show more button stay in view
      const endEl = projectsFeaturedEndRef.current;
      const sectionEl = projectsSectionRef.current;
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
      setShowAllProjects(true);
    }
  };

  const renderProjectCard = (project: FlagshipProject) => (
    <article
      key={project.id}
      onClick={() => setActiveProject(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveProject(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View project details: ${project.title}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#192030] bg-[#0D1119]/90 backdrop-blur-[2px] transition duration-300 hover:border-[#2E3B56] focus:outline-none focus:ring-2 focus:ring-[#FF5722]"
    >
      {/* Clean Blueprint Visual */}
      <div className="cad-grid-fine relative border-b border-[#161C29] bg-[#090C12] px-6 py-5">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>
            {project.code} · {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            {project.youtubeEmbed && <Play className="h-3 w-3 text-[#FF6E40]" />}
            {project.statusTag}
          </span>
        </div>
        <ProjectSchematic id={project.schematic} className="h-44 w-full" />
      </div>

      {/* Clean Editorial Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="font-mono text-xs text-slate-500">
          {project.clientLabel} · {project.keySpec}
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FF6E40]">
          {project.shortTitle}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.summary}</p>

        <div className="mt-6 flex items-center justify-between border-t border-[#161C29] pt-4 font-mono text-xs">
          <span className="text-slate-500">{project.lifecycleTags.join(' · ')}</span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-200 transition group-hover:text-[#FF6E40]">
            Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#080A0F] text-[#F4F6FA]">
      {/* Minimal Sticky Navigation */}
      <header className="no-print sticky top-0 z-40 border-b border-[#161C29] bg-[#080A0F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <a href="#" className="flex items-center gap-3">
            <span className="font-display text-sm font-bold tracking-wider text-white">
              {PROFILE.brandMark}
            </span>
            <span className="hidden font-mono text-[11px] text-slate-600 sm:inline">
              / {PROFILE.brandSub}
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#FF6E40]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#1E2638] p-2 text-slate-300 md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-[#161C29] bg-[#0A0D14] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xs text-slate-300 hover:text-[#FF5722]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="no-print">
        {/* HERO SECTION */}
        <section className="cad-grid relative overflow-hidden">
          <div
            ref={heroCanvasRef}
            className="relative min-h-[540px] sm:min-h-[600px]"
          >
            {/* Interactive Mouse-Tracking IK Robot Arm in Hero Background */}
            <HeroRobotBg containerRef={heroCanvasRef} />

            {/* Subtle soft readability vignette behind left text */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-[#080A0F]/82 via-[#080A0F]/40 to-transparent lg:w-3/5"
              aria-hidden="true"
            />
            {/* Top-left warm industrial accent wash for balanced Hero depth */}
            <div
              className="pointer-events-none absolute -top-28 -left-24 z-[1] h-80 w-80 rounded-full bg-[#FF5722]/[0.06] blur-[120px]"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-28 sm:px-10 sm:pt-32 sm:pb-36">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-wider text-[#FF6E40]">
                  {PROFILE.roleTitle}
                </p>

                <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {PROFILE.name}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {PROFILE.subheadline}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#FF6E40]"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#263044] bg-[#080A0F]/70 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-sm transition hover:border-slate-400 hover:text-white"
                  >
                    CV / Resume
                  </button>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-3 text-sm font-medium text-slate-400 transition hover:text-white"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Hairline-Divided Spec Strip (no heavy boxes) */}
          <div className="border-y border-[#171D2A] bg-[#090C12]/80">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#171D2A] px-6 sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {PROFILE.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`py-6 sm:py-7 ${idx > 0 ? 'lg:pl-8' : ''} lg:pr-6`}
                >
                  <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {m.value}
                  </div>
                  <div className="mt-1 text-sm text-slate-300">{m.label}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / HOW I WORK (Open 4-Column Spec Row) */}
        <section id="lifecycle" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                01 / How I Work
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From initial CAD layout to on-site handover.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Even in VP and CTO roles, I stay involved in the engineering work alongside my
                colleagues—whether that means checking a fixture in SolidWorks, walking through
                machining tolerances, or troubleshooting on the shop floor.
              </p>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {LIFECYCLE_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="flex flex-col border-t border-[#1E2638] pt-6"
                >
                  <span className="font-mono text-xs text-[#FF6E40]">{stage.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{stage.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {stage.description}
                  </p>
                  <p className="mt-5 font-mono text-[11px] leading-relaxed text-slate-500">
                    {stage.tools}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / SELECTED WORK (Spacious 2-Column Grid) */}
        <section
          id="projects"
          ref={projectsSectionRef}
          className="relative overflow-hidden border-t border-[#171D2A] bg-[#080A0F] py-24 sm:py-32"
        >
          {/* Full-width dimmed industrial robotic laser-welding backdrop; height-capped so it always fades out around the Show more line */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-0 max-h-[1080px] overflow-hidden select-none"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 98%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 98%)',
            }}
            aria-hidden="true"
          >
            <img
              src="./images/projects-bg.jpg"
              alt=""
              className={`block h-auto w-full saturate-[0.85] contrast-110 transition-opacity duration-700 ${
                showAllProjects ? 'opacity-[0.14]' : 'opacity-[0.20]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/85 via-transparent to-[#080A0F]/70" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                02 / Selected Work
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Industrial Robotics Projects
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Some systems I helped design, build, and commission throughout my career. Many
                defense and industrial lines are under NDA, so cards use simplified schematics
                alongside public videos and references.
              </p>
            </div>

            {/* Clean Filter Bar */}
            <div className="mt-8 flex flex-wrap gap-1.5">
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                      active
                        ? 'bg-white font-medium text-[#080A0F]'
                        : 'text-slate-400 hover:bg-[#141A26] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Spacious 2-Column Project Cards */}
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {filteredCategoryProjects.map(renderProjectCard)}
            </div>

            {/* Anchor marking the bottom of the featured grid for smooth scroll-safe collapse */}
            <div ref={projectsFeaturedEndRef} className="h-0" aria-hidden="true" />

            {/* Soft-Expanding Extra Projects Drawer (only in "All" view) */}
            {selectedCategory === 'All' && extraProjects.length > 0 && (
              <>
                <div
                  aria-hidden={!showAllProjects}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    showAllProjects
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'pointer-events-none grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid gap-8 pt-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-cols-2 ${
                        showAllProjects ? 'translate-y-0' : '-translate-y-2'
                      }`}
                    >
                      {extraProjects.map(renderProjectCard)}
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={handleToggleProjects}
                    aria-expanded={showAllProjects}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#242E42] bg-[#0D1119] px-6 py-2.5 font-mono text-xs text-slate-300 transition hover:border-slate-400 hover:text-white"
                  >
                    {showAllProjects ? (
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

        {/* 03 / PERSONAL LAB */}
        <LabSection />

        {/* 04 / EXPERIENCE (Clean Hairline-Separated Log) */}
        <section id="experience" className="border-t border-[#171D2A] py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-xl">
              <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                04 / Experience
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Career History
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                12+ years on the job across companies including the Intecro group in Ankara, Bursa,
                and Chicago—starting in concept CAD and moving into project management, engineering
                leadership, and U.S. operations.
              </p>
            </div>

            <div className="mt-14 divide-y divide-[#171D2A] border-y border-[#171D2A]">
              {EXPERIENCE_ROLES.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-6 py-9 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Left Meta Column */}
                  <div className="lg:col-span-4">
                    <div className="font-mono text-xs text-slate-300">{item.period}</div>
                    <div className="mt-1 font-mono text-xs text-slate-500">
                      {item.location} · {item.duration}
                    </div>
                    {item.concurrent && (
                      <div className="mt-2.5 inline-block rounded border border-[#243045] bg-[#0F1522] px-2 py-0.5 font-mono text-[10px] text-[#7DD3FC]">
                        Concurrent group role
                      </div>
                    )}
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                      <span className="text-sm font-medium text-[#FF6E40]">{item.company}</span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / STACK, EDUCATION & BACKGROUND (Clean Typographic Layout) */}
        <section id="stack" className="border-t border-[#171D2A] bg-[#0A0D13] py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="max-w-xl">
              <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                05 / Background
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tools, Education &amp; Earlier Work
              </h2>
            </div>

            <div className="mt-14 grid gap-14 lg:grid-cols-12">
              {/* Tools & Core Areas */}
              <div className="space-y-10 lg:col-span-7">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                    CAD, Simulation &amp; Software
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                    {TECHNICAL_STACK.engineering.map((tool) => (
                      <div key={tool.name} className="border-t border-[#1B2230] pt-3">
                        <div className="text-sm font-medium text-white">{tool.name}</div>
                        <div
                          className={`mt-0.5 font-mono text-[11px] ${
                            tool.note === 'Preferred' ? 'text-[#FF6E40]' : 'text-slate-500'
                          }`}
                        >
                          {tool.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                    Core Engineering Areas
                  </h3>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {TECHNICAL_STACK.coreCompetencies.map((skill) => (
                      <li key={skill} className="text-sm text-slate-300">
                        · {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Education & Languages */}
              <div className="space-y-10 lg:col-span-5">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                    Education
                  </h3>
                  <div className="mt-4 space-y-5">
                    {TECHNICAL_STACK.education.map((edu) => (
                      <div key={edu.institution} className="border-t border-[#1B2230] pt-3.5">
                        <div className="text-base font-semibold text-white">
                          {edu.institution}
                        </div>
                        <div className="mt-0.5 text-sm text-slate-300">{edu.degree}</div>
                        <div className="mt-0.5 font-mono text-xs text-slate-500">
                          {edu.period} · {edu.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                    Languages
                  </h3>
                  <div className="mt-4 space-y-2.5 border-t border-[#1B2230] pt-3.5">
                    {TECHNICAL_STACK.languages.map((lang) => (
                      <div
                        key={lang.language}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-slate-200">{lang.language}</span>
                        <span className="font-mono text-xs text-slate-500">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Earlier Internships & Campus Roles */}
            <div className="mt-16 border-t border-[#171D2A] pt-10">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Internships &amp; Campus Leadership
              </h3>
              <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {TECHNICAL_STACK.foundations.map((f) => (
                  <div key={f.org}>
                    <div className="font-mono text-[11px] text-slate-500">{f.period}</div>
                    <div className="mt-1 text-sm font-semibold text-white">{f.org}</div>
                    <div className="text-xs text-slate-300">{f.role}</div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">{f.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT FOOTER */}
        <footer id="contact" className="border-t border-[#171D2A] py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  06 / Contact
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#263147] bg-[#0D1119] ring-2 ring-[#FF5722]/20">
                    <img
                      src="./images/avatar.jpg"
                      alt={PROFILE.name}
                      className="h-full w-full scale-125 object-cover object-[42%_22%]"
                    />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      Get in touch.
                    </h2>
                    <div className="mt-0.5 font-mono text-xs text-slate-400">
                      {PROFILE.name} · {PROFILE.location}
                    </div>
                  </div>
                </div>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
                  If you’re looking for a hands-on engineering leader or want to talk robotics and
                  automation, feel free to reach out directly.
                </p>
                <p className="mt-5 font-mono text-xs text-slate-500">
                  {PROFILE.availability}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1E2638] bg-[#0D1119] px-4 py-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 truncate text-sm text-slate-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF5722]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] text-slate-400 transition hover:bg-[#171E2E] hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#1E2638] bg-[#0D1119] px-4 py-3 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FF5722] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#FF6E40]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Print / Save CV
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center justify-between gap-2 border-t border-[#151B27] pt-6 font-mono text-[11px] text-slate-600 sm:flex-row">
              <div>© {new Date().getFullYear()} {PROFILE.name}</div>
              <div>Built with React, TypeScript &amp; Tailwind CSS</div>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
