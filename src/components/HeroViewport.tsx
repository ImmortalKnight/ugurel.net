import React, { useState } from 'react';

interface Pose {
  id: string;
  label: string;
  modeCode: string;
  j: [number, number, number, number, number, number];
  shoulderAngle: number;
  elbowAngle: number;
  wristAngle: number;
  tcp: string;
  payload: string;
}

const POSES: Pose[] = [
  {
    id: 'weld',
    label: 'Arc / WAAM',
    modeCode: 'OP_MODE: SEAM_TRACK',
    j: [14.2, -32.8, 58.4, 0.0, 64.4, -14.2],
    shoulderAngle: -32,
    elbowAngle: 64,
    wristAngle: 52,
    tcp: 'X: 1420  Y: 048  Z: 615 mm',
    payload: '±0.05 mm',
  },
  {
    id: 'battery',
    label: 'EV Pack Assy',
    modeCode: 'OP_MODE: MODULE_PICK',
    j: [-22.5, -12.0, 42.6, 4.1, 88.2, 45.0],
    shoulderAngle: -14,
    elbowAngle: 86,
    wristAngle: 20,
    tcp: 'X: 1685  Y: -310  Z: 490 mm',
    payload: 'HIGH TAKT',
  },
  {
    id: 'wind',
    label: '9-Axis Wind',
    modeCode: 'OP_MODE: FORCE_CTRL',
    j: [31.0, 16.5, 36.2, -18.0, 41.5, 112.4],
    shoulderAngle: 18,
    elbowAngle: 34,
    wristAngle: 48,
    tcp: 'X: 1510  Y: 225  Z: 740 mm',
    payload: '9-AXIS SYNC',
  },
];

export const HeroViewport: React.FC = () => {
  const [poseIdx, setPoseIdx] = useState(0);
  const pose = POSES[poseIdx];

  // Forward kinematics for crisp 2D orthographic CAD preview
  const baseX = 112;
  const baseY = 238;
  const l1 = 98;
  const l2 = 90;
  const l3 = 36;

  const rad1 = ((pose.shoulderAngle - 90) * Math.PI) / 180;
  const j3x = baseX + Math.cos(rad1) * l1;
  const j3y = baseY + Math.sin(rad1) * l1;

  const rad2 = rad1 + (pose.elbowAngle * Math.PI) / 180;
  const j5x = j3x + Math.cos(rad2) * l2;
  const j5y = j3y + Math.sin(rad2) * l2;

  const rad3 = rad2 + (pose.wristAngle * Math.PI) / 180;
  const tcpx = j5x + Math.cos(rad3) * l3;
  const tcpy = j5y + Math.sin(rad3) * l3;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1F2737] bg-[#0C1018]/90 shadow-2xl shadow-black/60 backdrop-blur-sm">
      {/* Top Viewport Header Bar */}
      <div className="flex items-center justify-between border-b border-[#1F2737] bg-[#0F1420] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF5722] animate-pulse" />
          <span className="font-mono text-[11px] tracking-wider text-slate-300">
            KINEMATIC_CELL // SIM_VIEW
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[#38BDF8]">
          {pose.modeCode}
        </span>
      </div>

      {/* Main CAD Viewport */}
      <div className="cad-grid-fine relative px-4 pt-4 pb-2">
        <svg viewBox="0 0 360 280" fill="none" className="h-auto w-full">
          {/* Work Envelope Arcs */}
          <circle cx={baseX} cy={baseY} r="188" stroke="#38BDF8" strokeOpacity="0.14" strokeDasharray="4 4" />
          <circle cx={baseX} cy={baseY} r="132" stroke="#94A3B8" strokeOpacity="0.12" strokeDasharray="3 5" />

          {/* Floor Reference & Pedestal */}
          <line x1="20" y1="262" x2="340" y2="262" stroke="#334155" strokeWidth="1.5" />
          <rect x="74" y="246" width="76" height="16" rx="2" fill="#131B2B" stroke="#64748B" strokeWidth="1.4" />
          <path d="M88 246 L96 232 L128 232 L136 246 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.4" />

          {/* Workpiece Fixture Table on Right */}
          <rect x="226" y="216" width="98" height="46" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="1.3" />
          <rect x="240" y="202" width="70" height="14" rx="2" fill="#162033" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.2" />
          <text x="245" y="242" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">FIXTURE_DATUM</text>

          {/* TCP Crosshair Projection */}
          <line
            x1={tcpx}
            y1={tcpy}
            x2={tcpx}
            y2="202"
            stroke="#FF5722"
            strokeOpacity="0.38"
            strokeDasharray="3 3"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Articulated Arm Links */}
          <line
            x1={baseX}
            y1={baseY}
            x2={j3x}
            y2={j3y}
            stroke="#E2E8F0"
            strokeWidth="10"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <line
            x1={baseX}
            y1={baseY}
            x2={j3x}
            y2={j3y}
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          <line
            x1={j3x}
            y1={j3y}
            x2={j5x}
            y2={j5y}
            stroke="#F8FAFC"
            strokeWidth="8"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          <line
            x1={j5x}
            y1={j5y}
            x2={tcpx}
            y2={tcpy}
            stroke="#FF5722"
            strokeWidth="4.5"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Joints */}
          <circle cx={baseX} cy={baseY} r="10" fill="#080A0F" stroke="#FF5722" strokeWidth="2.5" />
          <circle
            cx={j3x}
            cy={j3y}
            r="8.5"
            fill="#080A0F"
            stroke="#FF5722"
            strokeWidth="2.4"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <circle
            cx={j5x}
            cy={j5y}
            r="6.5"
            fill="#080A0F"
            stroke="#38BDF8"
            strokeWidth="2"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Tool Center Point (TCP) */}
          <g style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <circle cx={tcpx} cy={tcpy} r="9" fill="#FF5722" fillOpacity="0.18" />
            <circle cx={tcpx} cy={tcpy} r="3.5" fill="#FF5722" />
          </g>

          {/* Corner Coordinate Readout */}
          <text x="16" y="24" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            {pose.tcp}
          </text>
          <text x="16" y="38" fill="#38BDF8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            PRECISION: {pose.payload}
          </text>
        </svg>

        {/* Joint Angle Telemetry Strip */}
        <div className="mt-2 grid grid-cols-6 gap-1.5 border-t border-[#1F2737] pt-3">
          {pose.j.map((angle, idx) => (
            <div key={idx} className="rounded bg-[#0A0D14] px-1.5 py-1 text-center border border-[#1A2130]">
              <div className="font-mono text-[9px] text-slate-500">J{idx + 1}</div>
              <div className="font-mono text-[10px] font-medium text-slate-200">
                {angle > 0 ? `+${angle.toFixed(1)}°` : `${angle.toFixed(1)}°`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Mode Switcher Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1F2737] bg-[#0B0E15] px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Simulate Cell:
        </span>
        <div className="flex gap-1.5">
          {POSES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPoseIdx(idx)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-all ${
                idx === poseIdx
                  ? 'bg-[#FF5722] text-white shadow-sm shadow-[#FF5722]/30'
                  : 'border border-[#232C3F] bg-[#111622] text-slate-400 hover:border-slate-500 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
