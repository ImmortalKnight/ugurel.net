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
  precision: string;
}

const POSES: Pose[] = [
  {
    id: 'weld',
    label: 'Arc / WAAM',
    modeCode: 'SEAM_TRACK',
    j: [14.2, -32.8, 58.4, 0.0, 64.4, -14.2],
    shoulderAngle: -32,
    elbowAngle: 64,
    wristAngle: 52,
    tcp: 'X 1420 · Y 048 · Z 615 mm',
    precision: '±0.05 mm',
  },
  {
    id: 'battery',
    label: 'EV Battery',
    modeCode: 'MODULE_PICK',
    j: [-22.5, -12.0, 42.6, 4.1, 88.2, 45.0],
    shoulderAngle: -14,
    elbowAngle: 86,
    wristAngle: 20,
    tcp: 'X 1685 · Y -310 · Z 490 mm',
    precision: 'HIGH TAKT',
  },
  {
    id: 'wind',
    label: '9-Axis Wind',
    modeCode: 'FORCE_CTRL',
    j: [31.0, 16.5, 36.2, -18.0, 41.5, 112.4],
    shoulderAngle: 18,
    elbowAngle: 34,
    wristAngle: 48,
    tcp: 'X 1510 · Y 225 · Z 740 mm',
    precision: '9-AXIS SYNC',
  },
];

export const HeroViewport: React.FC = () => {
  const [poseIdx, setPoseIdx] = useState(0);
  const pose = POSES[poseIdx];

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
    <div className="relative overflow-hidden rounded-2xl border border-[#1B2230] bg-[#0B0E15]">
      {/* Subtle Top Bar */}
      <div className="flex items-center justify-between border-b border-[#181F2C] px-4 py-2.5">
        <span className="font-mono text-[11px] text-slate-400">
          6-AXIS CELL // {pose.modeCode}
        </span>
        <span className="font-mono text-[10px] text-slate-500">{pose.precision}</span>
      </div>

      {/* CAD Viewport */}
      <div className="cad-grid-fine relative px-4 pt-3 pb-2">
        <svg viewBox="0 0 360 276" fill="none" className="h-auto w-full">
          <circle cx={baseX} cy={baseY} r="186" stroke="#94A3B8" strokeOpacity="0.09" strokeDasharray="4 4" />
          <circle cx={baseX} cy={baseY} r="130" stroke="#94A3B8" strokeOpacity="0.07" strokeDasharray="3 5" />

          {/* Floor & Pedestal */}
          <line x1="20" y1="260" x2="340" y2="260" stroke="#263042" strokeWidth="1.2" />
          <rect x="74" y="244" width="76" height="16" rx="2" fill="#121824" stroke="#475569" strokeWidth="1.2" />
          <path d="M88 244 L96 230 L128 230 L136 244 Z" fill="#182132" stroke="#64748B" strokeWidth="1.2" />

          {/* Workpiece Fixture */}
          <rect x="226" y="214" width="96" height="46" rx="3" fill="#0E131D" stroke="#283347" strokeWidth="1.2" />
          <rect x="240" y="200" width="68" height="14" rx="2" fill="#151D2D" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.1" />
          <text x="248" y="240" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono, monospace">FIXTURE</text>

          {/* TCP Projection */}
          <line
            x1={tcpx}
            y1={tcpy}
            x2={tcpx}
            y2="200"
            stroke="#FF5722"
            strokeOpacity="0.32"
            strokeDasharray="3 3"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Arm Links */}
          <line
            x1={baseX}
            y1={baseY}
            x2={j3x}
            y2={j3y}
            stroke="#CBD5E1"
            strokeWidth="9"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <line
            x1={baseX}
            y1={baseY}
            x2={j3x}
            y2={j3y}
            stroke="#0B0E15"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <line
            x1={j3x}
            y1={j3y}
            x2={j5x}
            y2={j5y}
            stroke="#F1F5F9"
            strokeWidth="7"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <line
            x1={j5x}
            y1={j5y}
            x2={tcpx}
            y2={tcpy}
            stroke="#FF5722"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Joints */}
          <circle cx={baseX} cy={baseY} r="9" fill="#0B0E15" stroke="#FF5722" strokeWidth="2.2" />
          <circle
            cx={j3x}
            cy={j3y}
            r="7.5"
            fill="#0B0E15"
            stroke="#FF5722"
            strokeWidth="2"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <circle
            cx={j5x}
            cy={j5y}
            r="5.5"
            fill="#0B0E15"
            stroke="#38BDF8"
            strokeWidth="1.8"
            style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <g style={{ transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <circle cx={tcpx} cy={tcpy} r="7.5" fill="#FF5722" fillOpacity="0.16" />
            <circle cx={tcpx} cy={tcpy} r="3" fill="#FF5722" />
          </g>

          <text x="14" y="22" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            {pose.tcp}
          </text>
        </svg>

        {/* Quiet Joint Readout */}
        <div className="mt-1 grid grid-cols-6 gap-2 border-t border-[#181F2C] pt-2.5 pb-1 text-center font-mono">
          {pose.j.map((angle, idx) => (
            <div key={idx}>
              <div className="text-[9px] text-slate-600">J{idx + 1}</div>
              <div className="text-[10.5px] text-slate-300">
                {angle > 0 ? `+${angle.toFixed(1)}°` : `${angle.toFixed(1)}°`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center justify-between gap-2 border-t border-[#181F2C] px-4 py-2.5">
        <span className="font-mono text-[10px] text-slate-500">Pose</span>
        <div className="flex gap-1.5">
          {POSES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPoseIdx(idx)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                idx === poseIdx
                  ? 'bg-[#FF5722] text-white'
                  : 'text-slate-400 hover:bg-[#141A26] hover:text-white'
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
