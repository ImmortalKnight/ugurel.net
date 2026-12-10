import React from 'react';
import type { SchematicId } from '../data/projects';

interface SchematicProps {
  id: SchematicId;
  className?: string;
}

export const ProjectSchematic: React.FC<SchematicProps> = ({ id, className = '' }) => {
  switch (id) {
    case 'ordnance':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="35mm Ordnance & Thermal Coating Cell Schematic">
          {/* Outer EX-proof safety zone boundary */}
          <rect x="20" y="18" width="380" height="174" rx="6" stroke="#FF5722" strokeOpacity="0.4" strokeDasharray="6 4" />
          <text x="30" y="33" fill="#FF5722" fontSize="8" fontFamily="JetBrains Mono, monospace">ZONE 1 // EX-PROOF ENCLOSURE</text>
          <text x="315" y="33" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">ZERO-SPARK</text>

          {/* Rotary Indexing Table */}
          <circle cx="135" cy="112" r="52" stroke="#38BDF8" strokeOpacity="0.35" strokeDasharray="3 3" />
          <circle cx="135" cy="112" r="36" fill="#0E1420" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="135" cy="112" r="10" stroke="#38BDF8" strokeWidth="1.2" />
          {/* 4 Ordnance Shell Stations */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 135 + Math.cos(rad) * 24;
            const cy = 112 + Math.sin(rad) * 24;
            return (
              <g key={deg}>
                <circle cx={cx} cy={cy} r="5.5" fill="#131B2B" stroke="#FF5722" strokeWidth="1.4" />
                <circle cx={cx} cy={cy} r="1.8" fill="#FF5722" />
              </g>
            );
          })}
          <text x="93" y="177" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">4-STA INDEX TABLE</text>

          {/* Thermal Coating Booth & High-Speed Shell Profile */}
          <path d="M235 84 L298 84 L322 98 L322 108 L298 122 L235 122 Z" fill="#111827" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="235" y1="103" x2="335" y2="103" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="4 3" />
          {/* Coating Nozzle Robot Arm */}
          <path d="M358 164 L358 136 L334 114 L304 128" stroke="#F4F6FA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="358" cy="164" r="6" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="334" cy="114" r="4" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          {/* Spray Cone */}
          <path d="M302 127 L278 121 L286 109 Z" fill="#FF5722" fillOpacity="0.28" stroke="#FF5722" strokeWidth="1" className="animate-scan-beam" />

          {/* Dimension Line */}
          <line x1="235" y1="68" x2="322" y2="68" stroke="#38BDF8" strokeWidth="1" />
          <line x1="235" y1="63" x2="235" y2="73" stroke="#38BDF8" strokeWidth="1" />
          <line x1="322" y1="63" x2="322" y2="73" stroke="#38BDF8" strokeWidth="1" />
          <text x="247" y="63" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">UNIFORM COAT</text>
          <text x="234" y="177" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">THERMAL BARRIER CELL</text>
        </svg>
      );

    case 'composite-waam':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="9-Axis Composite Filament Winding Schematic">
          {/* Axis reference */}
          <line x1="24" y1="168" x2="396" y2="168" stroke="#334155" strokeWidth="1" />
          <text x="28" y="30" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">9-AXIS TENSION &amp; FORCE CONTROL</text>

          {/* Headstock & Tailstock Mandrel Assembly */}
          <rect x="44" y="88" width="26" height="80" rx="2" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="242" y="96" width="20" height="72" rx="2" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />

          {/* Non-cylindrical Helicopter Rotor Coupling Mandrel */}
          <path
            d="M70 112 C95 96, 125 96, 156 106 C188 116, 215 102, 242 114 L242 132 C215 144, 188 130, 156 140 C125 150, 95 150, 70 134 Z"
            fill="#0F172A"
            stroke="#94A3B8"
            strokeWidth="1.6"
          />
          {/* Helical Composite Fiber Winding Pattern */}
          <path
            d="M84 104 L106 144 M102 101 L126 145 M122 101 L146 141 M142 104 L166 138 M164 108 L188 136 M186 110 L210 136 M208 110 L230 134"
            stroke="#FF5722"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          <path
            d="M84 142 L108 101 M104 145 L128 101 M124 144 L148 104 M146 140 L170 108 M168 137 L192 109 M190 136 L214 109 M212 135 L232 112"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          {/* Rotation Arrow */}
          <path d="M52 74 A16 10 0 0 1 78 74" stroke="#38BDF8" strokeWidth="1.4" fill="none" />
          <polygon points="78,74 72,70 74,77" fill="#38BDF8" />
          <text x="44" y="64" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">A7 ROTARY</text>

          {/* 6-Axis Robot Holding Tension Spool Head */}
          <path d="M352 168 L352 126 L316 84 L268 78 L218 96" stroke="#F4F6FA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="352" cy="168" r="7" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="352" cy="126" r="5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="316" cy="84" r="4.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="268" cy="78" r="4" fill="#080A0F" stroke="#38BDF8" strokeWidth="1.6" />

          {/* Fiber Tension Line */}
          <line x1="218" y1="96" x2="178" y2="112" stroke="#FF5722" strokeWidth="1.6" strokeDasharray="4 2" className="animate-dash-flow" />
          <circle cx="178" cy="112" r="3" fill="#FF5722" />
          <text x="296" y="185" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">6-AXIS + MANDREL</text>
          <text x="44" y="185" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">GÖKBEY ROTOR MANDREL</text>
        </svg>
      );

    case 'ev-battery':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="Automated EV Battery Module & Pack Line Schematic">
          <text x="24" y="28" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">EV BATTERY MODULE &amp; PACK AUTOMATION LINE</text>

          {/* Main Automated Conveyor Track */}
          <rect x="24" y="122" width="372" height="22" rx="3" fill="#101724" stroke="#475569" strokeWidth="1.4" />
          <line x1="34" y1="133" x2="386" y2="133" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="8 6" className="animate-dash-flow" />

          {/* 4 Modular Stations */}
          {[
            { x: 42, label: 'ST-01', sub: 'CELL STACK', active: false },
            { x: 134, label: 'ST-02', sub: 'LASER WELD', active: true },
            { x: 226, label: 'ST-03', sub: 'PACK ASSY', active: true },
            { x: 318, label: 'ST-04', sub: 'HV EOL QA', active: false },
          ].map((st) => (
            <g key={st.label}>
              {/* Station Portal */}
              <rect
                x={st.x}
                y="54"
                width="64"
                height="56"
                rx="4"
                fill="#111827"
                stroke={st.active ? '#FF5722' : '#475569'}
                strokeWidth="1.3"
              />
              {/* Battery Cell / Pack Matrix inside station */}
              <rect x={st.x + 12} y="76" width="40" height="20" rx="2" fill="#0B1120" stroke="#38BDF8" strokeWidth="1" />
              {[0, 1, 2, 3, 4].map((c) => (
                <line
                  key={c}
                  x1={st.x + 18 + c * 7}
                  y1="79"
                  x2={st.x + 18 + c * 7}
                  y2="93"
                  stroke={st.active ? '#FF5722' : '#38BDF8'}
                  strokeWidth="2.2"
                />
              ))}
              {/* Laser/Robot drop indicator */}
              {st.active && (
                <line x1={st.x + 32} y1="54" x2={st.x + 32} y2="75" stroke="#FF5722" strokeWidth="1.4" className="animate-scan-beam" />
              )}
              <text x={st.x + 6} y="67" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">{st.label}</text>
              <text x={st.x + 4} y="164" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono, monospace">{st.sub}</text>
            </g>
          ))}

          {/* High-voltage interlock bar */}
          <line x1="24" y1="182" x2="396" y2="182" stroke="#1E293B" strokeWidth="1" />
          <text x="24" y="195" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono, monospace">HV SAFETY INTERLOCK // TRACEABILITY MES // TAKT SYNC</text>
        </svg>
      );

    case 'wagon-120m':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="120-Meter Aluminum Railcar Welding Line Schematic">
          {/* 120m Dimension Span */}
          <line x1="24" y1="30" x2="396" y2="30" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="24" y1="24" x2="24" y2="36" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="396" y1="24" x2="396" y2="36" stroke="#38BDF8" strokeWidth="1.2" />
          <rect x="148" y="21" width="124" height="18" fill="#0E121A" />
          <text x="156" y="33" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">L = 120,000 mm SPAN</text>

          {/* Overhead Linear Track Beam */}
          <rect x="24" y="54" width="372" height="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />

          {/* Moving Dual Synchronized Gantry Carriages */}
          <g className="animate-gantry-slide">
            {/* Gantry 1 */}
            <rect x="86" y="50" width="32" height="18" rx="2" fill="#FF5722" fillOpacity="0.2" stroke="#FF5722" strokeWidth="1.5" />
            <path d="M102 68 L102 88 L118 106" stroke="#F4F6FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="106" r="3" fill="#FF5722" className="animate-pulse-slow" />
            {/* Gantry 2 */}
            <rect x="236" y="50" width="32" height="18" rx="2" fill="#FF5722" fillOpacity="0.2" stroke="#FF5722" strokeWidth="1.5" />
            <path d="M252 68 L252 88 L236 106" stroke="#F4F6FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="236" cy="106" r="3" fill="#FF5722" className="animate-pulse-slow" />
          </g>

          {/* Full-length Aluminum Railcar Body Profile */}
          <path
            d="M44 114 L376 114 L384 124 L384 156 L36 156 L36 124 Z"
            fill="#111827"
            stroke="#94A3B8"
            strokeWidth="1.6"
          />
          {/* Extrusion Seam Line */}
          <line x1="42" y1="126" x2="378" y2="126" stroke="#FF5722" strokeOpacity="0.65" strokeDasharray="5 3" />
          {/* Railcar Windows */}
          {[62, 108, 154, 200, 246, 292, 338].map((wx) => (
            <rect key={wx} x={wx} y="131" width="28" height="14" rx="2" fill="#080A0F" stroke="#475569" strokeWidth="1" />
          ))}

          {/* Ground Rail Bogie Supports */}
          <line x1="20" y1="168" x2="400" y2="168" stroke="#475569" strokeWidth="2" />
          <circle cx="88" cy="162" r="5" fill="#0E121A" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="106" cy="162" r="5" fill="#0E121A" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="314" cy="162" r="5" fill="#0E121A" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="332" cy="162" r="5" fill="#0E121A" stroke="#64748B" strokeWidth="1.5" />

          <text x="26" y="192" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">ALUMINUM EXTRUSION // ADAPTIVE SEAM TRACKING</text>
        </svg>
      );

    case 'gantry-12axis':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="12-Axis Coordinated Overhead Gantry Schematic">
          <text x="26" y="28" fill="#FF5722" fontSize="8" fontFamily="JetBrains Mono, monospace">12-AXIS COORDINATED GANTRY // U.S. ENERGY</text>

          {/* Heavy H-Frame Overhead Gantry Columns & Bridge */}
          <rect x="46" y="46" width="14" height="126" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="360" y="46" width="14" height="126" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="40" y="44" width="340" height="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />

          {/* X-Y-Z Linear Carriage */}
          <rect x="158" y="40" width="104" height="22" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <text x="179" y="54" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">X / Y / Z + R</text>

          {/* Twin Coordinated Inverted Manipulators */}
          <path d="M180 62 L180 86 L160 108 L178 124" stroke="#F4F6FA" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M240 62 L240 86 L260 108 L242 124" stroke="#F4F6FA" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="180" cy="86" r="3.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="240" cy="86" r="3.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="178" cy="124" r="3.5" fill="#FF5722" className="animate-pulse-slow" />
          <circle cx="242" cy="124" r="3.5" fill="#FF5722" className="animate-pulse-slow" />

          {/* Heavy Structural Cylindrical/Thick-Plate Weldment on Positioner */}
          <ellipse cx="210" cy="144" rx="54" ry="18" fill="#111827" stroke="#94A3B8" strokeWidth="1.6" />
          <ellipse cx="210" cy="144" rx="34" ry="10" stroke="#FF5722" strokeOpacity="0.65" strokeDasharray="4 3" />
          <rect x="192" y="162" width="36" height="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />

          {/* Ground Baseline */}
          <line x1="26" y1="172" x2="394" y2="172" stroke="#475569" strokeWidth="1.8" />
          <text x="104" y="192" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">SYNCHRONIZED HEAVY WELDMENT POSITIONER</text>
        </svg>
      );

    case 'metalg-robital':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="MetalG R2020 6-Axis Robot Arm & Robital Positioner Schematic">
          <text x="24" y="28" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">METALG R2020 (6-AXIS) + ROBITAL POSITIONER</text>

          {/* Reach Envelope Arc */}
          <path d="M98 166 A102 102 0 0 1 200 64" stroke="#38BDF8" strokeOpacity="0.3" strokeDasharray="4 4" />

          {/* 6-Axis Industrial Robot Arm (Orthographic Profile) */}
          <rect x="74" y="156" width="54" height="14" rx="2" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M101 156 L101 124 L132 72 L198 76 L216 92" stroke="#F4F6FA" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Joint Markers J1 - J6 */}
          {[
            { x: 101, y: 154, label: 'J1' },
            { x: 101, y: 124, label: 'J2' },
            { x: 132, y: 72, label: 'J3' },
            { x: 170, y: 74, label: 'J4' },
            { x: 198, y: 76, label: 'J5' },
            { x: 216, y: 92, label: 'J6' },
          ].map((j) => (
            <g key={j.label}>
              <circle cx={j.x} cy={j.y} r="5.5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
              <text x={j.x - 16} y={j.y - 10} fill="#FF5722" fontSize="7.5" fontFamily="JetBrains Mono, monospace">{j.label}</text>
            </g>
          ))}

          {/* Robital 2-Axis Drop-Center Rotary Positioner */}
          <rect x="266" y="156" width="112" height="14" rx="2" fill="#1E293B" stroke="#64748B" strokeWidth="1.4" />
          <rect x="272" y="106" width="16" height="50" fill="#131B2B" stroke="#94A3B8" strokeWidth="1.4" />
          <rect x="356" y="106" width="16" height="50" fill="#131B2B" stroke="#94A3B8" strokeWidth="1.4" />
          {/* Tilting Cradle & Faceplate */}
          <path d="M288 122 L356 122" stroke="#38BDF8" strokeWidth="2.5" />
          <ellipse cx="322" cy="122" rx="24" ry="8" fill="#0E121A" stroke="#FF5722" strokeWidth="1.5" />
          <text x="278" y="92" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">ROBITAL RP-AXIS</text>

          {/* Spec Callout Footer */}
          <text x="26" y="192" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">PAYLOAD: 10 KG // REPEATABILITY: ±0.05 MM // DFM PRODUCTIZED</text>
        </svg>
      );
  }
};

export const LabSchematic: React.FC<{ kind: 'fdm' | 'homelab' | 'home-auto' | 'electronics' }> = ({ kind }) => {
  switch (kind) {
    case 'fdm':
      return (
        <svg viewBox="0 0 260 110" fill="none" className="h-full w-full">
          <rect x="44" y="14" width="172" height="82" rx="3" stroke="#334155" strokeWidth="1.2" />
          <line x1="44" y1="36" x2="216" y2="36" stroke="#64748B" strokeWidth="1.6" />
          <rect x="116" y="26" width="28" height="18" rx="2" fill="#131B2B" stroke="#FF5722" strokeWidth="1.4" />
          <path d="M130 44 L130 56" stroke="#FF5722" strokeWidth="2" />
          <polygon points="104,84 156,84 148,58 112,58" fill="#0E1726" stroke="#38BDF8" strokeWidth="1.3" />
          <line x1="108" y1="74" x2="152" y2="74" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="110" y1="66" x2="150" y2="66" stroke="#38BDF8" strokeOpacity="0.45" />
          <text x="52" y="90" fill="#64748B" fontSize="7" fontFamily="JetBrains Mono, monospace">CAD → FDM // ±0.1mm FIT</text>
        </svg>
      );
    case 'home-auto':
      return (
        <svg viewBox="0 0 260 110" fill="none" className="h-full w-full">
          <rect x="102" y="34" width="56" height="42" rx="4" fill="#111827" stroke="#FF5722" strokeWidth="1.5" />
          <text x="113" y="58" fill="#F4F6FA" fontSize="8" fontFamily="JetBrains Mono, monospace">CORE</text>
          {[
            { x: 42, y: 28, label: 'SENS' },
            { x: 42, y: 82, label: 'PY' },
            { x: 218, y: 28, label: 'CTRL' },
            { x: 218, y: 82, label: 'LOG' },
          ].map((n) => (
            <g key={n.label}>
              <line x1={n.x} y1={n.y} x2="130" y2="55" stroke="#38BDF8" strokeOpacity="0.5" strokeDasharray="3 3" />
              <circle cx={n.x} cy={n.y} r="14" fill="#0E121A" stroke="#38BDF8" strokeWidth="1.2" />
              <text x={n.x - 10} y={n.y + 3} fill="#94A3B8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">{n.label}</text>
            </g>
          ))}
        </svg>
      );
    case 'homelab':
      return (
        <svg viewBox="0 0 260 110" fill="none" className="h-full w-full">
          {[22, 46, 70].map((y, idx) => (
            <g key={y}>
              <rect x="46" y={y} width="168" height="18" rx="2" fill="#111827" stroke={idx === 0 ? '#FF5722' : '#475569'} strokeWidth="1.2" />
              <circle cx="58" cy={y + 9} r="2.5" fill={idx === 0 ? '#FF5722' : '#38BDF8'} />
              <circle cx="67" cy={y + 9} r="2.5" fill="#22C55E" />
              <text x="80" y={y + 12} fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                {idx === 0 ? 'MIKROTIK ROUTEROS // VLAN' : idx === 1 ? 'LINUX HOST // DOCKER' : 'LOCAL SERVICES // VPN'}
              </text>
            </g>
          ))}
        </svg>
      );
    case 'electronics':
      return (
        <svg viewBox="0 0 260 110" fill="none" className="h-full w-full">
          <rect x="92" y="28" width="76" height="54" rx="3" fill="#111827" stroke="#38BDF8" strokeWidth="1.4" />
          {[38, 50, 62, 74].map((py) => (
            <g key={py}>
              <line x1="68" y1={py} x2="92" y2={py} stroke="#FF5722" strokeWidth="1.5" />
              <line x1="168" y1={py} x2="192" y2={py} stroke="#FF5722" strokeWidth="1.5" />
            </g>
          ))}
          <path d="M106 58 L116 58 L122 44 L130 68 L138 52 L144 58 L154 58" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="96" y="97" fill="#64748B" fontSize="7" fontFamily="JetBrains Mono, monospace">BENCH // MCU &amp; SHOP</text>
        </svg>
      );
  }
};
