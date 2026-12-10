import { useState } from 'react';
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
  Layers,
  MapPin,
  Briefcase,
  GraduationCap,
  Cpu,
  Globe,
  Compass,
} from 'lucide-react';
import { PROFILE, LIFECYCLE_STAGES } from './data/profile';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
  type ProjectCategory,
} from './data/projects';
import { EXPERIENCE_ROLES, TECHNICAL_STACK } from './data/experience';
import { HeroViewport } from './components/HeroViewport';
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
  { label: 'Lifecycle', href: '#lifecycle' },
  { label: 'Projects', href: '#projects' },
  { label: 'The Lab', href: '#lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<FlagshipProject | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects =
    selectedCategory === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === selectedCategory);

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
      {/* Sticky Top Navigation */}
      <header className="no-print sticky top-0 z-40 border-b border-[#1A2130]/90 bg-[#080A0F]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF5722]/40 bg-[#FF5722]/15 font-mono text-xs font-bold text-[#FF5722] transition group-hover:bg-[#FF5722] group-hover:text-white">
              OU
            </span>
            <div className="leading-tight">
              <div className="font-display text-sm font-bold tracking-wider text-white">
                {PROFILE.brandMark}
              </div>
              <div className="font-mono text-[10px] tracking-widest text-slate-500">
                {PROFILE.brandSub}
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-wide text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#FF5722]/20 transition hover:bg-[#FF6E40]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV / Resume</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#222B3D] bg-[#101521] p-2 text-slate-300 md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-[#1A2130] bg-[#0B0F17] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xs uppercase tracking-wider text-slate-300 hover:text-[#FF5722]"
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
        <section className="cad-grid relative overflow-hidden border-b border-[#1A2130]">
          {/* Subtle Industrial Orange & Blueprint Ambient Glows */}
          <div
            className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#FF5722]/10 blur-[120px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/8 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF5722]/35 bg-[#FF5722]/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#FF8A65]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5722]" />
                  Hands-On Engineering Leader • Industrial Robotics
                </div>

                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                  {PROFILE.name}
                  <span className="mt-2 block bg-gradient-to-r from-slate-200 via-slate-300 to-slate-500 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
                    CTO &amp; VP of Engineering — Turnkey Robotics &amp; Automation
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {PROFILE.subheadline}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF5722]/25 transition hover:bg-[#FF6E40]"
                  >
                    Explore Flagship Systems
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#2A3449] bg-[#101521] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
                  >
                    <FileText className="h-4 w-4 text-[#FF5722]" />
                    Open Print-Ready CV
                  </button>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1E2638] px-4 py-3 text-sm font-medium text-slate-400 transition hover:border-slate-500 hover:text-white"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                {/* Status Micro-Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1A2130] pt-5 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                    US &amp; EMEA Experience (Chicago / Ankara / Bursa)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-[#FF5722]" />
                    Bilingual EN / TR
                  </span>
                </div>
              </div>

              {/* Right Interactive Kinematic Viewport */}
              <div className="lg:col-span-5">
                <HeroViewport />
              </div>
            </div>

            {/* Impact Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[#1E2638] bg-[#0D111A]/90 p-5 backdrop-blur-sm transition hover:border-[#2C3852]"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold tracking-tight text-white">
                      {m.value}
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-[#FF5722]">
                      {m.unit}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-200">
                    {m.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FULL-LIFECYCLE HANDS-ON PIPELINE */}
        <section id="lifecycle" className="border-b border-[#1A2130] bg-[#0A0D14] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5722]">
                <Compass className="h-4 w-4" />
                Full-Lifecycle Execution
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Not a Slide-Deck Executive. Involved at Every Stage.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                Across 11+ years growing from Concept Designer to VP of Engineering and CTO, I’ve
                worked shoulder-to-shoulder with mechanical, electrical, and robotics engineers—from
                first SolidWorks layout through machine-shop DFM, shop-floor build, and customer
                commissioning.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {LIFECYCLE_STAGES.map((stage, index) => (
                <div
                  key={stage.step}
                  className="group relative flex flex-col rounded-2xl border border-[#1E2638] bg-[#0F141F] p-6 transition duration-300 hover:border-[#FF5722]/50"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#FF5722]">
                      {stage.step}
                    </span>
                    {index < LIFECYCLE_STAGES.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-[#FF5722] lg:block" />
                    )}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest text-[#38BDF8]">
                    {stage.subtitle}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-white">{stage.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {stage.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#1A2130] pt-4">
                    {stage.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#222B3D] bg-[#0A0E16] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FLAGSHIP INDUSTRIAL CASE STUDIES */}
        <section id="projects" className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5722]">
                  <Layers className="h-4 w-4" />
                  Flagship Industrial Systems
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Turnkey Robotics &amp; Automation Case Studies
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-400">
                  Selected systems delivered across Intecro Robotics and Intecro Emobility. Because
                  many programs operate under strict defense and industrial NDAs, projects are
                  illustrated with sanitized engineering schematics alongside verified public videos
                  and official references.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((category) => {
                  const count =
                    category === 'All'
                      ? FLAGSHIP_PROJECTS.length
                      : FLAGSHIP_PROJECTS.filter((p) => p.category === category).length;
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                        active
                          ? 'bg-[#FF5722] font-semibold text-white shadow-md shadow-[#FF5722]/25'
                          : 'border border-[#222B3D] bg-[#0F1420] text-slate-400 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {category} <span className="opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cards Grid */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const badgeClass =
                  project.badgeTone === 'nda'
                    ? 'border-[#FF5722]/40 bg-[#FF5722]/10 text-[#FF8A65]'
                    : project.badgeTone === 'video'
                    ? 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC]'
                    : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';

                return (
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
                    aria-label={`Inspect case study: ${project.title}`}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#1E2638] bg-[#0E121B] transition duration-300 hover:-translate-y-1 hover:border-[#FF5722]/55 hover:shadow-xl hover:shadow-black/50 focus:outline-none focus:ring-2 focus:ring-[#FF5722]"
                  >
                    {/* Blueprint Schematic Header */}
                    <div className="cad-grid-fine relative border-b border-[#1A2130] bg-[#090C13] p-4">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${badgeClass}`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {project.code}
                        </span>
                      </div>

                      <div className="my-1">
                        <ProjectSchematic id={project.schematic} className="h-36 w-full" />
                      </div>

                      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span className="text-[#38BDF8]">{project.keySpec}</span>
                        {project.youtubeEmbed && (
                          <span className="inline-flex items-center gap-1 text-[#7DD3FC]">
                            <Play className="h-3 w-3 fill-current" /> Video Inside
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="font-mono text-[11px] text-slate-500">
                        {project.clientLabel}
                      </div>
                      <h3 className="mt-1 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#FF8A65]">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                        {project.summary}
                      </p>

                      {/* Lifecycle Tags & Action */}
                      <div className="mt-5 border-t border-[#1A2130] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.lifecycleTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-[#222B3D] bg-[#131926] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3.5 flex items-center justify-between font-mono text-xs font-medium text-[#FF5722]">
                          <span>Open Engineering Dossier</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PERSONAL WORKSHOP / THE LAB */}
        <LabSection />

        {/* CAREER PROGRESSION TIMELINE */}
        <section id="experience" className="border-t border-[#1A2130] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5722]">
                <Briefcase className="h-4 w-4" />
                Career Progression
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                11+ Years Growing From Concept CAD to CTO
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                A decade-long trajectory across the Intecro group—scaling technical organizations in
                Ankara, Bursa, and Chicago while remaining deeply connected to engineering execution.
              </p>
            </div>

            <div className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-gradient-to-b before:from-[#FF5722] before:via-[#232D42] before:to-transparent sm:before:left-[19px]">
              {EXPERIENCE_ROLES.map((item) => (
                <div key={item.id} className="relative pl-11 sm:pl-14">
                  {/* Timeline Node */}
                  <span
                    className={`absolute top-6 left-[9px] h-3.5 w-3.5 rounded-full border-2 sm:left-[13px] ${
                      item.level === 'executive'
                        ? 'border-[#FF5722] bg-[#FF5722]/30 shadow-[0_0_12px_rgba(255,87,34,0.6)]'
                        : 'border-[#38BDF8] bg-[#080A0F]'
                    }`}
                  />

                  <div className="rounded-2xl border border-[#1E2638] bg-[#0E121B] p-6 transition hover:border-[#2E3A54]">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-white">{item.role}</h3>
                          {item.concurrent && (
                            <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#7DD3FC]">
                              CONCURRENT GROUP ROLE
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-slate-300">
                          <span className="font-semibold text-[#FF8A65]">{item.company}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-slate-400">{item.location}</span>
                        </div>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <div className="font-mono text-xs font-medium text-slate-200">
                          {item.period}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500">
                          {item.duration}
                        </div>
                      </div>
                    </div>

                    {item.concurrentNote && (
                      <p className="mt-2 font-mono text-[11px] text-[#7DD3FC]/80">
                        ↳ {item.concurrentNote}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#1A2130] pt-4">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5722]" />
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

        {/* TECHNICAL STACK, EDUCATION & EARLY FOUNDATIONS */}
        <section id="stack" className="border-t border-[#1A2130] bg-[#0A0D14] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5722]">
                <Cpu className="h-4 w-4" />
                Technical Stack &amp; Credentials
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tools, Education &amp; Engineering Foundations
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: CAD & Robotics Software Stack */}
              <div className="rounded-2xl border border-[#1E2638] bg-[#0E121B] p-6 lg:col-span-7">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                  CAD, Simulation &amp; Engineering Software
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {TECHNICAL_STACK.engineering.map((tool) => (
                    <div
                      key={tool.name}
                      className={`rounded-xl border p-3 ${
                        tool.tag === 'Preferred'
                          ? 'border-[#FF5722]/45 bg-[#FF5722]/10'
                          : 'border-[#1F2737] bg-[#111622]'
                      }`}
                    >
                      <div className="text-xs font-semibold text-white">{tool.name}</div>
                      <div
                        className={`mt-1 font-mono text-[10px] ${
                          tool.tag === 'Preferred' ? 'text-[#FF8A65]' : 'text-slate-500'
                        }`}
                      >
                        {tool.tag}
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="mt-7 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                  Core Engineering &amp; Leadership Capabilities
                </h3>
                <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                  {TECHNICAL_STACK.coreCompetencies.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 rounded-lg border border-[#1A2130] bg-[#0B0E16] px-3 py-2 text-xs text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF5722]" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Education & Languages */}
              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className="rounded-2xl border border-[#1E2638] bg-[#0E121B] p-6">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <div className="mt-4 space-y-4">
                    {TECHNICAL_STACK.education.map((edu) => (
                      <div
                        key={edu.institution}
                        className="border-l-2 border-[#FF5722]/60 pl-4"
                      >
                        <div className="text-base font-bold text-white">{edu.institution}</div>
                        <div className="text-sm text-slate-300">{edu.degree}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                          {edu.period} • {edu.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#1E2638] bg-[#0E121B] p-6">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                    <Globe className="h-4 w-4" />
                    Languages
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {TECHNICAL_STACK.languages.map((lang) => (
                      <div
                        key={lang.language}
                        className="flex items-center justify-between rounded-lg border border-[#1A2130] bg-[#0B0E16] px-3.5 py-2.5 text-sm"
                      >
                        <span className="font-medium text-white">{lang.language}</span>
                        <span className="font-mono text-xs text-slate-400">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Early Engineering Foundations (Internships & Leadership) */}
            <div className="mt-6 rounded-2xl border border-[#1E2638] bg-[#0E121B] p-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                Early Engineering Internships &amp; Campus Leadership
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TECHNICAL_STACK.foundations.map((f) => (
                  <div
                    key={f.org}
                    className="rounded-xl border border-[#1A2130] bg-[#0A0E16] p-4"
                  >
                    <div className="font-mono text-[10px] text-[#38BDF8]">{f.period}</div>
                    <div className="mt-1 text-sm font-semibold text-white">{f.org}</div>
                    <div className="text-xs font-medium text-[#FF8A65]">{f.role}</div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{f.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT FOOTER */}
        <footer id="contact" className="cad-crosshair relative border-t border-[#1A2130] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-3xl border border-[#232D42] bg-gradient-to-br from-[#101522] via-[#0D111A] to-[#0A0D14] p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="font-mono text-xs uppercase tracking-widest text-[#FF5722]">
                    Direct Contact
                  </div>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Let’s Build Something Real.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Looking for a hands-on CTO, VP of Engineering, or Principal Robotics Leader who
                    can scale engineering teams and still jump into SolidWorks or onto the factory
                    floor? Reach out directly.
                  </p>
                  <p className="mt-4 font-mono text-xs text-slate-400">
                    {PROFILE.availability}
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#253047] bg-[#090C13] px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-2.5 truncate text-sm font-medium text-white hover:text-[#FF8A65]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#FF5722]" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#263147] bg-[#121826] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-slate-500 hover:text-white"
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

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#253047] bg-[#101624] px-4 py-3 text-xs font-semibold text-white transition hover:border-[#38BDF8]/60 hover:bg-[#141C2E]"
                    >
                      LinkedIn Profile
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setCvOpen(true)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF5722] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#FF6E40]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Print / Save CV
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#182030] pt-6 font-mono text-[11px] text-slate-500 sm:flex-row">
              <div>
                © {new Date().getFullYear()} {PROFILE.name}. Built for static GitHub Pages
                deployment.
              </div>
              <div>
                NDA-Safe Engineering Portfolio • Schematics &amp; Verified Public References
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
