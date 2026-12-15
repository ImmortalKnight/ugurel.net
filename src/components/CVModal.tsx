import React, { useEffect } from 'react';
import { X, Printer, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EXPERIENCE_ROLES, TECHNICAL_STACK } from '../data/experience';
import { FLAGSHIP_PROJECTS } from '../data/projects';

interface CVModalProps {
  open: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="CV Preview"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#20283A] bg-[#0B0F17] shadow-2xl print:max-h-none print:rounded-none print:border-none print:bg-white print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#1A2130] bg-[#0E131E] px-6 py-3.5">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              CV / Resume (Print-Ready)
            </span>
            <span className="ml-3 hidden font-mono text-[11px] text-slate-400 sm:inline">
              ATS-friendly 2-page layout
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF6E40]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-[#151B28] hover:text-white"
              aria-label="Close CV preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="print-only-cv overflow-y-auto bg-white p-6 text-slate-900 sm:p-10 print:overflow-visible print:p-0">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-sans text-3xl font-bold tracking-tight text-slate-950">
                  {PROFILE.name}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-[#D84315]">
                  Mechanical Engineer · CTO &amp; VP of Engineering (Industrial Robotics &amp; Automation)
                </p>
              </div>
              <div className="space-y-0.5 text-xs text-slate-700 sm:text-right">
                <div>
                  {PROFILE.email} ·{' '}
                  <a
                    href="https://ugurel.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-800 underline"
                  >
                    ugurel.net
                  </a>
                </div>
                <div>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-800 underline"
                  >
                    {PROFILE.linkedinLabel}
                    <ExternalLink className="no-print h-3 w-3" />
                  </a>
                </div>
                <div className="text-[11px] text-slate-600">
                  US &amp; EMEA · Valid B1/B2 Visa (Available for On-Site Interviews)
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <section className="mt-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Summary
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              Mechanical engineer and engineering leader with 12+ years designing, building, and commissioning
              industrial robotic systems across defense, aerospace, EV battery manufacturing, rail, and heavy
              industry. Progressed from Concept Designer and Project Manager to VP of Engineering and CTO while
              staying hands-on alongside teams in SolidWorks/NX design, DFM reviews, mechanical assembly, and
              on-site commissioning. Bilingual (English/Turkish) with U.S. and EMEA project experience.
            </p>
          </section>

          {/* Selected Projects */}
          <section className="mt-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Selected Projects
            </h2>
            <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {FLAGSHIP_PROJECTS.filter((p) => p.featured).map((p) => (
                <div key={p.id} className="rounded border border-slate-200 bg-slate-50/70 px-2.5 py-1.5">
                  <div className="text-[11px] font-bold text-slate-900">{p.shortTitle}</div>
                  <div className="text-[10.5px] leading-snug text-slate-600">
                    {p.clientLabel} · {p.keySpec}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Experience
            </h2>
            <div className="mt-2.5 space-y-3.5">
              {EXPERIENCE_ROLES.map((item) => (
                <div key={item.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-slate-950">{item.role}</span>
                      <span className="text-xs text-slate-700"> — {item.company}</span>
                      {item.concurrent && (
                        <span className="ml-2 rounded bg-orange-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-orange-800">
                          Concurrent Group Role
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-medium text-slate-600">
                      {item.period} · {item.location}
                    </div>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                    {item.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Education */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-300 pt-4 sm:grid-cols-2">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
                Tools &amp; Skills
              </h2>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Software:</strong>{' '}
                {TECHNICAL_STACK.engineering.map((e) => e.name).join(', ')}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Core Areas:</strong>{' '}
                {TECHNICAL_STACK.coreCompetencies.join(' · ')}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Workshop / Hobbies:</strong> 3D Printing, Machining,
                Local LLMs &amp; Agentic Workflows, Python Scripting, Home Automation, Hobby Electronics,
                PC Hardware, Small-Scale Networks, Cycling.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
                Education &amp; Languages
              </h2>
              <div className="mt-1.5 space-y-1.5">
                {TECHNICAL_STACK.education.map((edu) => (
                  <div key={edu.institution} className="text-[11px]">
                    <div className="font-bold text-slate-900">{edu.institution}</div>
                    <div className="text-slate-700">
                      {edu.degree} ({edu.period})
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-700">
                <strong className="text-slate-900">Languages:</strong>{' '}
                {TECHNICAL_STACK.languages.map((l) => `${l.language} (${l.level})`).join(' · ')}
              </p>
            </div>
          </div>

          {/* Internships & Volunteer Leadership */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Internships &amp; Volunteer Leadership
            </h2>
            <div className="mt-2.5 space-y-2.5">
              {TECHNICAL_STACK.foundations.map((item) => (
                <div key={item.org} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-slate-950">{item.role}</span>
                      <span className="text-xs text-slate-700"> — {item.org}</span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-600">
                      {item.period} · {item.location}
                    </div>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-700">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
