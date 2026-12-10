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
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="35mm Ordnance Production Cell Schematic">
          {/* Outer EX-proof safety zone boundary */}
          <rect x="24" y="18" width="372" height="174" rx="6" stroke="#FF5722" strokeOpacity="0.4" strokeDasharray="6 4" />
          <text x="36" y="34" fill="#FF5722" fontSize="8" fontFamily="JetBrains Mono, monospace">ZONE 1 // EX-PROOF CELL</text>
          <text x="312" y="34" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">35MM AHEAD</text>

          {/* 6-Station Precision Indexing Table */}
          <circle cx="176" cy="112" r="58" stroke="#38BDF8" strokeOpacity="0.32" strokeDasharray="3 3" />
          <circle cx="176" cy="112" r="42" fill="#0E1420" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="176" cy="112" r="12" stroke="#38BDF8" strokeWidth="1.2" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 176 + Math.cos(rad) * 28;
            const cy = 112 + Math.sin(rad) * 28;
            return (
              <g key={deg}>
                <circle cx={cx} cy={cy} r="5.5" fill="#131B2B" stroke="#FF5722" strokeWidth="1.4" />
                <circle cx={cx} cy={cy} r="1.8" fill="#FF5722" />
              </g>
            );
          })}

          {/* Input Conveyor */}
          <rect x="40" y="102" width="70" height="20" rx="2" fill="#101724" stroke="#475569" strokeWidth="1.2" />
          <line x1="46" y1="112" x2="104" y2="112" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="5 4" className="animate-dash-flow" />

          {/* Ex-Proof Handling Robot */}
          <path d="M336 164 L336 128 L292 88 L234 106" stroke="#F4F6FA" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="336" cy="164" r="6.5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="292" cy="88" r="4.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="234" cy="106" r="3" fill="#38BDF8" />

          <text x="116" y="182" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">6-STA INDEXING // ZERO-SPARK HANDLING</text>
        </svg>
      );

    case 'coating':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="High-Speed Ordnance Thermal Coating Cell Schematic">
          <rect x="24" y="18" width="372" height="174" rx="6" stroke="#38BDF8" strokeOpacity="0.32" strokeDasharray="5 4" />
          <text x="36" y="34" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">THERMAL BARRIER COATING BOOTH</text>

          {/* Rotary Drive Headstock */}
          <rect x="52" y="80" width="28" height="62" rx="2" fill="#131B2B" stroke="#64748B" strokeWidth="1.4" />
          <path d="M58 68 A12 7 0 0 1 78 68" stroke="#38BDF8" strokeWidth="1.3" fill="none" />
          <polygon points="78,68 72,64 74,71" fill="#38BDF8" />

          {/* High-Speed Ordnance Aerodynamic Profile */}
          <path d="M80 92 L200 92 L248 106 L248 116 L200 130 L80 130 Z" fill="#111827" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="74" y1="111" x2="262" y2="111" stroke="#38BDF8" strokeOpacity="0.4" strokeDasharray="4 3" />
          {/* Coated Thermal Layer Highlight */}
          <path d="M108 92 L200 92 L244 105 M108 130 L200 130 L244 117" stroke="#FF5722" strokeWidth="2.2" strokeOpacity="0.85" />

          {/* Dimension Callout */}
          <line x1="108" y1="74" x2="244" y2="74" stroke="#38BDF8" strokeWidth="1" />
          <line x1="108" y1="69" x2="108" y2="79" stroke="#38BDF8" strokeWidth="1" />
          <line x1="244" y1="69" x2="244" y2="79" stroke="#38BDF8" strokeWidth="1" />
          <text x="134" y="69" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">UNIFORM LAYER PROFILE</text>

          {/* 6-Axis Coating Robot & Spray Cone */}
          <path d="M352 168 L352 134 L314 102 L268 134" stroke="#F4F6FA" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="352" cy="168" r="6.5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="314" cy="102" r="4.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <path d="M266 134 L224 126 L238 113 Z" fill="#FF5722" fillOpacity="0.3" stroke="#FF5722" strokeWidth="1" className="animate-scan-beam" />

          <text x="40" y="180" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">ROTARY SYNC // CONSTANT NOZZLE STANDOFF</text>
        </svg>
      );

    case 'composite':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="9-Axis Composite Filament Winding Schematic">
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

          <path d="M52 74 A16 10 0 0 1 78 74" stroke="#38BDF8" strokeWidth="1.4" fill="none" />
          <polygon points="78,74 72,70 74,77" fill="#38BDF8" />
          <text x="44" y="64" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">A7 ROTARY</text>

          {/* 6-Axis Robot Holding Tension Spool Head */}
          <path d="M352 168 L352 126 L316 84 L268 78 L218 96" stroke="#F4F6FA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="352" cy="168" r="7" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="352" cy="126" r="5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="316" cy="84" r="4.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="268" cy="78" r="4" fill="#080A0F" stroke="#38BDF8" strokeWidth="1.6" />

          <line x1="218" y1="96" x2="178" y2="112" stroke="#FF5722" strokeWidth="1.6" strokeDasharray="4 2" className="animate-dash-flow" />
          <circle cx="178" cy="112" r="3" fill="#FF5722" />
          <text x="296" y="185" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">6-AXIS + MANDREL</text>
          <text x="44" y="185" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">GÖKBEY ROTOR MANDREL</text>
        </svg>
      );

    case 'waam':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="Robotic Wire Arc Additive Manufacturing Schematic">
          <text x="26" y="30" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">ROBOTIC WAAM // MULTI-PASS DEPOSITION</text>

          {/* Base Floor & Tilt-Rotary Build Table */}
          <line x1="24" y1="170" x2="396" y2="170" stroke="#334155" strokeWidth="1.2" />
          <rect x="84" y="154" width="136" height="16" rx="2" fill="#131B2B" stroke="#64748B" strokeWidth="1.4" />
          <rect x="96" y="144" width="112" height="10" rx="1" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Stacked Additive Metal Layers (Aerospace Cone / Wall Profile) */}
          {[0, 1, 2, 3, 4, 5, 6].map((layer) => {
            const y = 138 - layer * 7.5;
            const inset = layer * 5;
            const isTop = layer === 6;
            return (
              <rect
                key={layer}
                x={110 + inset}
                y={y}
                width={84 - inset * 2}
                height="5.5"
                rx="2.5"
                fill={isTop ? '#FF5722' : '#0F172A'}
                fillOpacity={isTop ? 0.35 : 1}
                stroke={isTop ? '#FF5722' : '#64748B'}
                strokeWidth="1.2"
              />
            );
          })}

          {/* WAAM Robot + Wire-Feed Torch */}
          <path d="M342 170 L342 120 L292 64 L218 64 L166 78" stroke="#F4F6FA" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="342" cy="170" r="6.5" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
          <circle cx="292" cy="64" r="4.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="218" cy="64" r="4" fill="#080A0F" stroke="#38BDF8" strokeWidth="1.6" />

          {/* Active Arc Bead Glow */}
          <line x1="166" y1="78" x2="156" y2="91" stroke="#FF5722" strokeWidth="2.2" />
          <circle cx="156" cy="92" r="8" fill="#FF5722" fillOpacity="0.22" className="animate-pulse-slow" />
          <circle cx="156" cy="92" r="2.8" fill="#FF5722" />

          {/* Thermal Sensor Callout */}
          <line x1="78" y1="92" x2="132" y2="92" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="3 3" />
          <text x="34" y="88" fill="#38BDF8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">LAYER N</text>
          <text x="26" y="190" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">WIRE-FEED ARC // THERMAL &amp; PATH CONTROL</text>
        </svg>
      );

    case 'ev-battery':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="Automated EV Battery Module & Pack Line Schematic">
          <text x="24" y="28" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">EV BATTERY MODULE &amp; PACK AUTOMATION LINE</text>

          <rect x="24" y="122" width="372" height="22" rx="3" fill="#101724" stroke="#475569" strokeWidth="1.4" />
          <line x1="34" y1="133" x2="386" y2="133" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="8 6" className="animate-dash-flow" />

          {[
            { x: 42, label: 'ST-01', sub: 'CELL STACK', active: false },
            { x: 134, label: 'ST-02', sub: 'LASER WELD', active: true },
            { x: 226, label: 'ST-03', sub: 'PACK ASSY', active: true },
            { x: 318, label: 'ST-04', sub: 'HV EOL QA', active: false },
          ].map((st) => (
            <g key={st.label}>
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
              {st.active && (
                <line x1={st.x + 32} y1="54" x2={st.x + 32} y2="75" stroke="#FF5722" strokeWidth="1.4" className="animate-scan-beam" />
              )}
              <text x={st.x + 6} y="67" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">{st.label}</text>
              <text x={st.x + 4} y="164" fill="#CBD5E1" fontSize="7.5" fontFamily="JetBrains Mono, monospace">{st.sub}</text>
            </g>
          ))}

          <line x1="24" y1="182" x2="396" y2="182" stroke="#1E293B" strokeWidth="1" />
          <text x="24" y="195" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono, monospace">HV SAFETY INTERLOCK // TRACEABILITY MES // TAKT SYNC</text>
        </svg>
      );

    case 'wagon-120m':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="120-Meter Aluminum Railcar Welding Line Schematic">
          <line x1="24" y1="30" x2="396" y2="30" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="24" y1="24" x2="24" y2="36" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="396" y1="24" x2="396" y2="36" stroke="#38BDF8" strokeWidth="1.2" />
          <rect x="148" y="21" width="124" height="18" fill="#090C12" />
          <text x="156" y="33" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">L = 120,000 mm SPAN</text>

          <rect x="24" y="54" width="372" height="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />

          <g className="animate-gantry-slide">
            <rect x="86" y="50" width="32" height="18" rx="2" fill="#FF5722" fillOpacity="0.2" stroke="#FF5722" strokeWidth="1.5" />
            <path d="M102 68 L102 88 L118 106" stroke="#F4F6FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="106" r="3" fill="#FF5722" className="animate-pulse-slow" />
            <rect x="236" y="50" width="32" height="18" rx="2" fill="#FF5722" fillOpacity="0.2" stroke="#FF5722" strokeWidth="1.5" />
            <path d="M252 68 L252 88 L236 106" stroke="#F4F6FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="236" cy="106" r="3" fill="#FF5722" className="animate-pulse-slow" />
          </g>

          <path
            d="M44 114 L376 114 L384 124 L384 156 L36 156 L36 124 Z"
            fill="#111827"
            stroke="#94A3B8"
            strokeWidth="1.6"
          />
          <line x1="42" y1="126" x2="378" y2="126" stroke="#FF5722" strokeOpacity="0.65" strokeDasharray="5 3" />
          {[62, 108, 154, 200, 246, 292, 338].map((wx) => (
            <rect key={wx} x={wx} y="131" width="28" height="14" rx="2" fill="#080A0F" stroke="#475569" strokeWidth="1" />
          ))}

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

          <rect x="46" y="46" width="14" height="126" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="360" y="46" width="14" height="126" fill="#131B2B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="40" y="44" width="340" height="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />

          <rect x="158" y="40" width="104" height="22" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <text x="179" y="54" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">X / Y / Z + R</text>

          <path d="M180 62 L180 86 L160 108 L178 124" stroke="#F4F6FA" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M240 62 L240 86 L260 108 L242 124" stroke="#F4F6FA" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="180" cy="86" r="3.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="240" cy="86" r="3.5" fill="#080A0F" stroke="#FF5722" strokeWidth="1.8" />
          <circle cx="178" cy="124" r="3.5" fill="#FF5722" className="animate-pulse-slow" />
          <circle cx="242" cy="124" r="3.5" fill="#FF5722" className="animate-pulse-slow" />

          <ellipse cx="210" cy="144" rx="54" ry="18" fill="#111827" stroke="#94A3B8" strokeWidth="1.6" />
          <ellipse cx="210" cy="144" rx="34" ry="10" stroke="#FF5722" strokeOpacity="0.65" strokeDasharray="4 3" />
          <rect x="192" y="162" width="36" height="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />

          <line x1="26" y1="172" x2="394" y2="172" stroke="#475569" strokeWidth="1.8" />
          <text x="104" y="192" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">SYNCHRONIZED HEAVY WELDMENT POSITIONER</text>
        </svg>
      );

    case 'metalg':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="MetalG R2020 6-Axis Industrial Robot Arm Schematic">
          <text x="26" y="28" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">METALG R2020 // 6-AXIS PROTOTYPE</text>

          {/* Reach Envelope Arc */}
          <circle cx="144" cy="148" r="118" stroke="#38BDF8" strokeOpacity="0.18" strokeDasharray="4 4" />
          <line x1="36" y1="172" x2="384" y2="172" stroke="#334155" strokeWidth="1.2" />

          {/* Pedestal + 6-Axis Arm */}
          <rect x="112" y="156" width="64" height="16" rx="2" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M144 156 L144 122 L182 64 L268 72 L292 94" stroke="#F4F6FA" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          {[
            { x: 144, y: 154, label: 'J1' },
            { x: 144, y: 122, label: 'J2' },
            { x: 182, y: 64, label: 'J3' },
            { x: 230, y: 68, label: 'J4' },
            { x: 268, y: 72, label: 'J5' },
            { x: 292, y: 94, label: 'J6' },
          ].map((j) => (
            <g key={j.label}>
              <circle cx={j.x} cy={j.y} r="6" fill="#080A0F" stroke="#FF5722" strokeWidth="2" />
              <text x={j.x - 18} y={j.y - 10} fill="#FF5722" fontSize="8" fontFamily="JetBrains Mono, monospace">{j.label}</text>
            </g>
          ))}

          {/* Flange Callout */}
          <line x1="292" y1="94" x2="334" y2="94" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="304" y="88" fill="#38BDF8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">10 KG TCP</text>

          <text x="36" y="192" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">REPEATABILITY: ±0.05 MM // MASS: ~150 KG // DFM</text>
        </svg>
      );

    case 'robital':
      return (
        <svg viewBox="0 0 420 210" fill="none" className={className} role="img" aria-label="Robital Drop-Center Rotary Positioner Schematic">
          <text x="26" y="28" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">ROBITAL // HEAVY-PAYLOAD POSITIONERS</text>

          <line x1="28" y1="168" x2="392" y2="168" stroke="#334155" strokeWidth="1.2" />

          {/* Heavy Weldment Base & Twin Towers */}
          <rect x="64" y="152" width="292" height="16" rx="2" fill="#1E293B" stroke="#64748B" strokeWidth="1.4" />
          <rect x="74" y="76" width="28" height="76" rx="2" fill="#131B2B" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="318" y="84" width="24" height="68" rx="2" fill="#131B2B" stroke="#94A3B8" strokeWidth="1.5" />

          {/* Tilt Axis Centerline */}
          <line x1="60" y1="106" x2="360" y2="106" stroke="#38BDF8" strokeOpacity="0.4" strokeDasharray="5 4" />

          {/* Drop-Center U-Cradle + Rotary Faceplate */}
          <path d="M102 106 L124 106 L136 134 L284 134 L296 106 L318 106" stroke="#F4F6FA" strokeWidth="3.2" strokeLinejoin="round" />
          <ellipse cx="210" cy="126" rx="52" ry="12" fill="#0F172A" stroke="#FF5722" strokeWidth="1.8" />
          <ellipse cx="210" cy="126" rx="24" ry="5.5" stroke="#38BDF8" strokeWidth="1.1" strokeDasharray="3 3" />

          {/* Axis Rotation Arrows */}
          <path d="M64 62 A18 10 0 0 1 102 62" stroke="#FF5722" strokeWidth="1.5" fill="none" />
          <polygon points="102,62 96,58 98,65" fill="#FF5722" />
          <text x="64" y="52" fill="#FF5722" fontSize="8" fontFamily="JetBrains Mono, monospace">A1 TILT</text>
          <text x="186" y="100" fill="#38BDF8" fontSize="8" fontFamily="JetBrains Mono, monospace">A2 ROTARY</text>

          <text x="58" y="190" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">STANDARDIZED EXTERNAL AXES // MODULAR DRIVETRAIN</text>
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
