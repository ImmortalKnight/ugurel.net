export type ProjectCategory =
  | 'All'
  | 'Defense & Aerospace'
  | 'E-Mobility'
  | 'Heavy Industry'
  | 'R&D';

export type SchematicId =
  | 'ordnance'
  | 'coating'
  | 'composite'
  | 'waam'
  | 'ev-battery'
  | 'wagon-120m'
  | 'gantry-12axis'
  | 'metalg'
  | 'robital';

export interface PublicReference {
  label: string;
  url: string;
}

export interface FlagshipProject {
  id: string;
  code: string;
  featured: boolean;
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
  // --- FEATURED 6 (shown by default in "All") ---
  {
    id: 'ordnance-ahead',
    code: '01',
    featured: true,
    title: '35mm AHEAD & Small/Medium Caliber Ordnance Production Lines',
    shortTitle: '35mm AHEAD & Military Ordnance Lines',
    category: 'Defense & Aerospace',
    statusTag: 'NDA Sanitized',
    clientLabel: 'Military Programs',
    keySpec: '20mm–155mm · Ex-Proof',
    summary:
      'Automated turnkey production lines for 35mm AHEAD airburst ammunition as well as smaller-caliber military ordnance.',
    schematic: 'ordnance',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Calibers', value: 'Small/medium & 35mm AHEAD' },
      { label: 'Environment', value: 'Zero-spark / explosion-proof' },
      { label: 'Process', value: 'Robotic handling, indexing & assembly' },
      { label: 'Validation', value: 'OLP simulation → on-site SAT' },
    ],
    myRole:
      'Led cross-functional engineering teams and worked directly in fixture design, machining/DFM reviews, shop-floor build, and commissioning for turnkey military ammunition production cells.',
    challenge:
      'Energetic manufacturing leaves no margin for spark risk, mechanical drift, or inconsistent repeatability across high-volume ballistic components.',
    approach:
      'Built explosion-proof robotic cells with precision multi-station indexing tables and custom tooling, verifying safety interlocks, clearances, and cycle timing in offline simulation before floor installation.',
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
    id: 'gokbey-composite',
    code: '02',
    featured: true,
    title: '9-Axis Robotic Composite Filament Winding (TAI GÖKBEY)',
    shortTitle: 'TAI GÖKBEY Composite Filament Winding',
    category: 'Defense & Aerospace',
    statusTag: 'Public Reference',
    clientLabel: 'TUSAŞ (TAI)',
    keySpec: '9-Axis · Force & Tension Control',
    summary:
      'Domestic 9-axis tension- and force-controlled robotic fiber filament winding system developed for GÖKBEY helicopter blade couplings.',
    schematic: 'composite',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Kinematics', value: '9-axis synchronized winding' },
      { label: 'Control', value: 'Closed-loop fiber tension & force' },
      { label: 'Component', value: 'Helicopter blade / rotor couplings' },
      { label: 'Platform', value: 'TUSAŞ GÖKBEY helicopter' },
    ],
    myRole:
      'Led mechanical design and integration while working hands-on on custom winding head mechanics, mandrel fixturing, cell assembly, and test runs.',
    challenge:
      'Winding continuous composite fiber onto non-cylindrical, flight-critical helicopter mandrels requires steady fiber tension tightly synchronized with 6-axis + rotary mandrel motion.',
    approach:
      'Integrated multi-axis robot kinematics with a custom tension-controlled winding end-effector and rotary mandrel axes, verifying collision-free winding trajectories in SolidWorks and Visual Components.',
    references: [
      {
        label: 'GÖKBEY Composite Winding Case (Intecro)',
        url: 'https://intecro.com.tr/tr/islerimiz_detay/in-the-production-of-domestic-helicopter-gokbey-robotic-based-domestic-composite-technology/',
      },
    ],
  },
  {
    id: 'roketsan-waam',
    code: '03',
    featured: true,
    title: 'Experimental Robotic Welding & WAAM Systems (Roketsan)',
    shortTitle: 'Experimental Welding & Robotic WAAM',
    category: 'Defense & Aerospace',
    statusTag: 'Public Reference',
    clientLabel: 'Roketsan',
    keySpec: 'Robotic WAAM · Additive R&D',
    summary:
      'Custom experimental robotic arc-welding and Wire Arc Additive Manufacturing (WAAM) R&D cells built for aerospace and defense structures.',
    schematic: 'waam',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Process', value: 'Wire Arc Additive Manufacturing (WAAM)' },
      { label: 'Scope', value: 'Experimental welding & layer deposition' },
      { label: 'Hardware', value: 'Multi-axis robot + synchronized positioner' },
      { label: 'Focus', value: 'Thermal control & multi-pass accuracy' },
    ],
    myRole:
      'Directed cell architecture and worked alongside the team on mechanical setup, torch/positioner integration, and experimental process commissioning.',
    challenge:
      'Building near-net-shape metal structures layer by layer introduces cumulative heat input, distortion, and bead-geometry drift unless motion and arc parameters stay tightly coordinated.',
    approach:
      'Paired high-repeatability robotic manipulators with synchronized rotary/tilt positioners and advanced arc-welding power sources, tuning multi-pass paths and cooling intervals on real test parts.',
    references: [
      {
        label: 'Intecro & MetalWorm WAAM Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
  {
    id: 'ev-battery',
    code: '04',
    featured: true,
    title: 'EV Battery Module & Pack Production Lines (Siro / Togg)',
    shortTitle: 'Siro / Togg EV Battery Lines',
    category: 'E-Mobility',
    statusTag: 'Video Reference',
    clientLabel: 'Siro Energy (Togg Technology Campus)',
    keySpec: 'Prototype → Mass Production',
    summary:
      'Prototype setups and automated battery module and pack assembly systems built while serving as Head of Engineering at Intecro Emobility.',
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
      'EV battery lines combine heavy pack handling, tight mechanical tolerances, high-voltage safety interlocks, and strict takt times while product designs are still maturing from prototype to production.',
    approach:
      'Laid out modular stations combining industrial robots, conveyance, automated joining, and end-of-line checks so prototype learnings carried straight into mass-production hardware.',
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
    id: 'gantry-12axis',
    code: '05',
    featured: true,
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
    id: 'metalg-r2020',
    code: '06',
    featured: true,
    title: 'Domestic 6-Axis Industrial Robot Arm Prototype (MetalG R2020)',
    shortTitle: '6-Axis Robot Arm Prototype (MetalG)',
    category: 'R&D',
    statusTag: 'Public Reference',
    clientLabel: 'Intecro R&D · MetalG Robotics',
    keySpec: '6-Axis · 10 kg · ±0.05 mm',
    summary:
      'Hands-on mechanical design and prototyping for Intecro’s TÜBİTAK-backed domestic 6-axis industrial robot manipulator.',
    schematic: 'metalg',
    lifecycleTags: ['Design', 'DFM', 'Assembly'],
    specs: [
      { label: 'Model', value: 'MetalG R2020 (6-axis manipulator)' },
      { label: 'Payload', value: '10 kg (~150 kg arm structure)' },
      { label: 'Repeatability', value: '±0.05 mm' },
      { label: 'Work', value: 'Castings, gearboxes, kinematics & DFM' },
    ],
    myRole:
      'Worked directly on detailed mechanical design, joint architecture, and DFM iterations for the prototype 6-axis industrial manipulator.',
    challenge:
      'Designing an industrial robot arm from scratch means balancing structural stiffness, backlash-free gearbox integration, cable routing, weight distribution, and manufacturability.',
    approach:
      'Iterated on cast/machined arm housings, bearing preloads, and kinematic envelopes in SolidWorks/NX alongside local foundries and machine shops.',
    references: [
      {
        label: 'MetalG R2020 Public Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },

  // --- ADDITIONAL 3 (revealed via "Show all 9" or when filtering by category) ---
  {
    id: 'roketsan-coating',
    code: '07',
    featured: false,
    title: 'High-Speed Ordnance Heat-Shield Coating Systems (Roketsan)',
    shortTitle: 'Heat-Shield Coating Systems (Roketsan)',
    category: 'Defense & Aerospace',
    statusTag: 'NDA Sanitized',
    clientLabel: 'Roketsan',
    keySpec: 'Thermal Barrier · Contoured Spray',
    summary:
      'Robotic heat-shield coating systems engineered for uniform thermal barrier application on high-speed ordnance bodies.',
    schematic: 'coating',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Application', value: 'High-speed ordnance heat-shield coating' },
      { label: 'Kinematics', value: '6-axis robot + rotary workpiece drive' },
      { label: 'Requirement', value: 'Uniform layer thickness on contours' },
      { label: 'Environment', value: 'Controlled spray & exhaust booth' },
    ],
    myRole:
      'Led mechanical and cell design while working hands-on through booth layout, rotary holding fixtures, assembly, and coating-path commissioning.',
    challenge:
      'Maintaining tight, repeatable thermal-coating thickness over tapered aerodynamic surfaces demands steady nozzle standoff, angle control, and synchronized part rotation.',
    approach:
      'Combined multi-axis coating robots with precision rotary workpiece drives and offline-validated spray trajectories to hold consistent surface speed and overlap.',
    references: [
      {
        label: 'Intecro Defence & Aerospace',
        url: 'https://intecrodefenceaerospace.com/',
      },
    ],
  },
  {
    id: 'wagon-120m',
    code: '08',
    featured: false,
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
    id: 'robital-peripherals',
    code: '09',
    featured: false,
    title: 'Robital Rotary Positioners & Standardized Peripherals',
    shortTitle: 'Robital Positioners & Peripherals',
    category: 'R&D',
    statusTag: 'Public Reference',
    clientLabel: 'Robital · Intecro Robotics',
    keySpec: 'External Axes · Heavy Payload',
    summary:
      'Design and continuous engineering improvement across standardized rotary positioners, drop-center tables, linear sliders, and robotic peripherals.',
    schematic: 'robital',
    lifecycleTags: ['Design', 'DFM', 'Assembly'],
    specs: [
      { label: 'Product Line', value: 'Rotary, drop-center & multi-axis positioners' },
      { label: 'Integration', value: 'Compatible with major industrial robot brands' },
      { label: 'Engineering', value: 'Structural rigidity, drivetrain & serviceability' },
      { label: 'Goal', value: 'Repeatable batch-manufacturable hardware' },
    ],
    myRole:
      'Designed new external-axis mechanisms and led ongoing DFM, stiffness, and assembly-time improvements across the Robital peripheral lineup.',
    challenge:
      'Turning custom project positioners into a commercial product family requires handling high payloads and weldment inertia while keeping machining, assembly, and spare-parts costs predictable.',
    approach:
      'Standardized weldment frames, drive interfaces, and modular sub-assemblies in SolidWorks so positioners and linear tracks could be built reliably in repeatable batches.',
    references: [
      {
        label: 'Robital Rotary Positioners',
        url: 'https://robital.com/rp-series-rotary-positioners/',
      },
      {
        label: 'Robital Digital Catalogs',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
      },
    ],
  },
];
