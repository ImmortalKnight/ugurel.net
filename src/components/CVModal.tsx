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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Executive CV Preview"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#232C3F] bg-[#0B0F17] shadow-2xl print:max-h-none print:rounded-none print:border-none print:bg-white print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2737] bg-[#0E131E] px-5 py-3.5">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              ATS-FRIENDLY EXECUTIVE CV
            </span>
            <span className="ml-3 hidden font-mono text-[11px] text-slate-400 sm:inline">
              Clean 2-page print layout • Zero dark-mode ink waste
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF6E40]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#232C3F] bg-[#131926] p-2 text-slate-400 transition hover:text-white"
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
                <p className="mt-0.5 text-sm font-semibold uppercase tracking-wider text-[#D84315]">
                  Mechanical Engineer • CTO &amp; VP of Engineering — Industrial Robotics &amp; Automation
                </p>
              </div>
              <div className="space-y-0.5 text-xs text-slate-700 sm:text-right">
                <div>{PROFILE.email}</div>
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
                  US &amp; EMEA • Valid B1/B2 Visa (Available for On-Site Interviews)
                </div>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <section className="mt-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Executive Profile
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              Hands-on Chief Technology Officer and VP of Engineering with 11+ years scaling turnkey industrial
              robotics and automation systems across Defense, Aerospace, E-Mobility, Rail, and Heavy Industry.
              Progressed from Concept Designer and Project Manager to executive leadership while remaining directly
              involved alongside engineering teams in 3D CAD design (SolidWorks/NX), DFM/manufacturing reviews,
              shop-floor mechanical assembly, and on-site commissioning. Bilingual (English/Turkish) with cross-border
              U.S. and EMEA deployment leadership.
            </p>
          </section>

          {/* Selected Flagship Programs */}
          <section className="mt-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Selected Flagship Programs
            </h2>
            <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {FLAGSHIP_PROJECTS.map((p) => (
                <div key={p.id} className="rounded border border-slate-200 bg-slate-50/70 px-2.5 py-1.5">
                  <div className="text-[11px] font-bold text-slate-900">{p.shortTitle}</div>
                  <div className="text-[10.5px] leading-snug text-slate-600">
                    {p.clientLabel} — {p.keySpec}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
              Professional Experience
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
                      {item.period} | {item.location}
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

          {/* Skills, Education & Languages */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-300 pt-4 sm:grid-cols-2">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-900">
                Engineering Stack &amp; Core Skills
              </h2>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">CAD &amp; Simulation:</strong>{' '}
                {TECHNICAL_STACK.engineering.map((e) => e.name).join(', ')}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Leadership &amp; Execution:</strong>{' '}
                {TECHNICAL_STACK.coreCompetencies.join(' • ')}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                <strong className="text-slate-900">Personal Workshop:</strong> 3D Printing, Machining,
                Python Automation, Home Automation, Hobby Electronics, Linux/Docker &amp; MikroTik Networking.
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
                {TECHNICAL_STACK.languages.map((l) => `${l.language} (${l.level})`).join(' • ')}
              </p>
              <p className="mt-1.5 text-[10.5px] text-slate-600">
                <strong className="text-slate-800">Earlier Foundations:</strong> R&amp;D Intern (TUSAŞ Engine
                Industries), Production Intern (FNSS Defense Systems), Founding President (Bilkent Society of ME),
                Director of IT (MUN Turkey).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
