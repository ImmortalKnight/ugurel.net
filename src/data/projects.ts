export type ProjectCategory =
  | 'All'
  | 'Defense & Aerospace'
  | 'E-Mobility'
  | 'Heavy Industry'
  | 'R&D';

export type SchematicId =
  | 'ordnance'
  | 'composite-waam'
  | 'ev-battery'
  | 'wagon-120m'
  | 'gantry-12axis'
  | 'metalg-robital';

export interface PublicReference {
  label: string;
  url: string;
}

export interface FlagshipProject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  statusTag: string;
  clientLabel: string;
  keySpec: string;
  summary: string;
  schematic: SchematicId;
  lifecycleTags: ('Design' | 'DFM' | 'Assembly' | 'Commissioning')[];
  specs: { label: string; value: string }[];
  myRole: string;
  challenge: string;
  approach: string;
  youtubeEmbed?: {
    videoId: string;
    title: string;
    caption: string;
  };
  references: PublicReference[];
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'ordnance-coating',
    code: '01',
    title: '35mm AHEAD Ordnance Lines & High-Speed Heat-Shield Coating',
    shortTitle: '35mm AHEAD Ordnance & Thermal Coating',
    category: 'Defense & Aerospace',
    statusTag: 'NDA Sanitized',
    clientLabel: 'Military Programs & Roketsan',
    keySpec: '20mm–155mm · Ex-Proof',
    summary:
      'Automated production lines for 35mm AHEAD and smaller-caliber ammunition, plus robotic heat-shield coating cells for high-speed ordnance.',
    schematic: 'ordnance',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Scope', value: '35mm AHEAD & small/medium calibers' },
      { label: 'Environment', value: 'Zero-spark / explosion-proof' },
      { label: 'Process', value: 'Handling, indexing & thermal coating' },
      { label: 'Validation', value: 'OLP simulation → on-site SAT' },
    ],
    myRole:
      'Led engineering teams and worked directly in fixture design, fabrication reviews, shop-floor build, and commissioning across military ordnance lines and Roketsan heat-shield coating cells.',
    challenge:
      'Energetic manufacturing leaves no margin for spark risk, mechanical drift, or inconsistent repeatability. On high-speed ordnance bodies, heat-shield coating also has to stay uniform over contoured surfaces.',
    approach:
      'Built explosion-proof robotic cells with custom precision indexing fixtures and synchronized multi-axis spray paths, checking clearances and cycle timing in offline simulation before floor installation.',
    references: [
      {
        label: 'Intecro Defence & Aerospace',
        url: 'https://intecrodefenceaerospace.com/',
      },
      {
        label: 'Intecro Public Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
  {
    id: 'composite-waam',
    code: '02',
    title: '9-Axis Composite Winding (TAI GÖKBEY) & Experimental WAAM',
    shortTitle: 'TAI GÖKBEY Composite Winding & WAAM',
    category: 'Defense & Aerospace',
    statusTag: 'Public Reference',
    clientLabel: 'TUSAŞ (TAI) & Roketsan',
    keySpec: '9-Axis Force Control · WAAM',
    summary:
      'Robotic fiber filament winding for GÖKBEY helicopter rotor couplings, alongside experimental robotic welding and Wire Arc Additive Manufacturing (WAAM) systems.',
    schematic: 'composite-waam',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Kinematics', value: '9-axis synchronized winding' },
      { label: 'Control', value: 'Tension & force-controlled fiber feed' },
      { label: 'Additive R&D', value: 'Robotic WAAM & experimental welding' },
      { label: 'Component', value: 'Helicopter blade / rotor couplings' },
    ],
    myRole:
      'Led mechanical design and integration while working hands-on on custom winding hardware, cell assembly, and testing for both the TAI composite winding line and Roketsan WAAM R&D systems.',
    challenge:
      'Winding continuous composite fiber onto non-cylindrical helicopter mandrels requires steady fiber tension synchronized with 6-axis + rotary motion. WAAM cells bring their own problem: managing heat buildup and distortion over multi-pass builds.',
    approach:
      'Paired multi-axis robots with custom tension-controlled winding heads and arc-welding power sources, using SolidWorks and Visual Components to verify collision-free toolpaths before running test parts.',
    references: [
      {
        label: 'GÖKBEY Composite Winding Case (Intecro)',
        url: 'https://intecro.com.tr/tr/islerimiz_detay/in-the-production-of-domestic-helicopter-gokbey-robotic-based-domestic-composite-technology/',
      },
      {
        label: 'Intecro & MetalWorm Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
  {
    id: 'ev-battery',
    code: '03',
    title: 'EV Battery Module & Pack Production Lines (Siro / Togg)',
    shortTitle: 'Siro / Togg EV Battery Lines',
    category: 'E-Mobility',
    statusTag: 'Video Reference',
    clientLabel: 'Siro Energy (Togg Technology Campus)',
    keySpec: 'Prototype → Mass Production',
    summary:
      'Prototype lines and automated battery module and pack assembly systems built while serving as Head of Engineering at Intecro Emobility.',
    schematic: 'ev-battery',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Role', value: 'Head of Engineering, Intecro Emobility' },
      { label: 'Scope', value: 'Battery module & pack assembly' },
      { label: 'Phase', value: 'Prototype validation → mass production' },
      { label: 'Site', value: 'Siro Battery Technology Center' },
    ],
    myRole:
      'Directed mechanical and electrical hardware teams from early prototype fixtures through full-scale automated battery module and pack lines, staying involved in design reviews, assembly, and line bring-up.',
    challenge:
      'EV battery lines combine heavy pack handling, tight mechanical tolerances, high-voltage safety interlocks, and strict takt-time requirements—all while product designs are still evolving from prototype to production.',
    approach:
      'Laid out modular stations combining industrial robots, conveyance, automated joining, and end-of-line checks so prototype learnings could carry straight into mass-production hardware.',
    youtubeEmbed: {
      videoId: 'LYWWL3aex0g',
      title: 'Intecro Electromobility — Siro Battery Lines',
      caption: 'Official Intecro Electromobility video from the Siro Battery Technology Center.',
    },
    references: [
      {
        label: 'Anadolu Agency Coverage (EN)',
        url: 'https://www.aa.com.tr/en/turkiye/turkiye-uses-next-gen-industrial-robots-in-defense-production/3659766',
      },
      {
        label: 'Watch on YouTube',
        url: 'https://www.youtube.com/watch?v=LYWWL3aex0g',
      },
    ],
  },
  {
    id: 'wagon-120m',
    code: '04',
    title: '120-Meter Aluminum Wagon Welding Line (TÜRASAŞ)',
    shortTitle: '120m Aluminum Wagon Welding Line',
    category: 'Heavy Industry',
    statusTag: 'Video Reference',
    clientLabel: 'TÜRASAŞ',
    keySpec: '120m Span · Multi-Robot Gantry',
    summary:
      'A 120-meter automated multi-robot gantry welding system for full-length aluminum railway wagon bodies, side panels, and roofs.',
    schematic: 'wagon-120m',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Length', value: '120 meters (full wagon span)' },
      { label: 'Material', value: 'Aluminum extrusions' },
      { label: 'Layout', value: 'Multi-robot overhead gantries' },
      { label: 'Tracking', value: 'Real-time seam tracking' },
    ],
    myRole:
      'Oversaw the mechanical and cell architecture and worked alongside the team through structural design, fabrication coordination, mechanical assembly, and on-site commissioning.',
    challenge:
      'Welding aluminum extrusions across a 120-meter span magnifies thermal expansion, rail deflection, datum alignment error, and multi-robot coordination issues.',
    approach:
      'Used heavy linear tracks and synchronized overhead gantries paired with seam-tracking sensors and aluminum welding procedures to keep weld penetration and geometry consistent over the full length.',
    youtubeEmbed: {
      videoId: '6y97DXiZ7IU',
      title: 'Intecro Rail & Wagon Robotic Welding Reference',
      caption: 'Public Intecro rail and wagon robotic welding video showing comparable gantry welding architecture.',
    },
    references: [
      {
        label: 'Intecro Wagon & Rail Systems',
        url: 'https://intecro.com.tr/tr/wagon-industry-and-rail-systems/',
      },
      {
        label: 'Watch on YouTube',
        url: 'https://www.youtube.com/watch?v=6y97DXiZ7IU',
      },
    ],
  },
  {
    id: 'gantry-12axis',
    code: '05',
    title: '12-Axis Robotic Gantry Welding System (U.S. Energy Sector)',
    shortTitle: '12-Axis Gantry Welding System (U.S.)',
    category: 'Heavy Industry',
    statusTag: 'NDA Sanitized',
    clientLabel: 'U.S. Energy & Heavy Industrial Client (NDA)',
    keySpec: '12-Axis Coordinated Gantry',
    summary:
      'Custom 12-axis coordinated overhead robotic gantry welding system engineered for heavy structural energy-sector fabrication in the United States.',
    schematic: 'gantry-12axis',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Kinematics', value: '12 synchronized axes' },
      { label: 'Location', value: 'United States deployment' },
      { label: 'Application', value: 'Heavy thick-plate structural welding' },
      { label: 'Client', value: 'Anonymized (NDA)' },
    ],
    myRole:
      'Led technical architecture and cross-border engineering coordination between Turkey and the U.S., staying involved in gantry mechanics, kinematic simulation, and deployment planning.',
    challenge:
      'Keeping 12 synchronized axes accurate over large, thick-walled weldments while meeting U.S. industrial safety and weld quality expectations.',
    approach:
      'Designed a stiff overhead multi-axis gantry integrated with synchronized external axes and verified reach, weld posture, and clearances in offline simulation ahead of build.',
    references: [
      {
        label: 'Intecro Gantry & Heavy Industry Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
  {
    id: 'metalg-robital',
    code: '06',
    title: '6-Axis Robot Arm Prototype (MetalG R2020) & Robital Positioners',
    shortTitle: '6-Axis Robot Arm & Robital Peripherals',
    category: 'R&D',
    statusTag: 'Public Reference',
    clientLabel: 'Intecro R&D · MetalG · Robital',
    keySpec: '6-Axis · 10 kg · ±0.05 mm',
    summary:
      'Mechanical design work on Intecro’s domestic 6-axis industrial robot arm prototype and ongoing design improvements across Robital positioners and peripherals.',
    schematic: 'metalg-robital',
    lifecycleTags: ['Design', 'DFM', 'Assembly'],
    specs: [
      { label: 'Robot Arm', value: 'MetalG R2020 (6-axis, 10 kg payload)' },
      { label: 'Repeatability', value: '±0.05 mm (~150 kg structure)' },
      { label: 'Peripherals', value: 'Robital rotary & multi-axis positioners' },
      { label: 'Work', value: 'Mechanical design, gearbox fit & DFM' },
    ],
    myRole:
      'Worked directly on mechanical design, prototyping, and DFM iterations for the TÜBİTAK-supported 6-axis industrial robot prototype, and regularly designed and refined Robital rotary positioners, sliders, and external axes.',
    challenge:
      'Turning a custom mechanism into a repeatable product means balancing structural stiffness, backlash-free gearbox integration, serviceability, and machining cost.',
    approach:
      'Iterated on castings, machined housings, bearing arrangements, and kinematics in SolidWorks/NX with machine shops so parts could be built reliably in batches rather than as one-offs.',
    references: [
      {
        label: 'Robital Rotary Positioners',
        url: 'https://robital.com/rp-series-rotary-positioners/',
      },
      {
        label: 'MetalG R2020 & Robital Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
];
