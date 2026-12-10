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
  note?: string;
}

export interface FlagshipProject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  badge: string;
  badgeTone: 'nda' | 'public' | 'video';
  clientLabel: string;
  keySpec: string;
  summary: string;
  schematic: SchematicId;
  lifecycleTags: ('Design' | 'DFM' | 'Assembly' | 'Commissioning')[];
  specs: { label: string; value: string }[];
  leadershipAndHandsOn: string;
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
    code: 'SYS-01',
    title: '35mm AHEAD Ordnance Lines & High-Speed Heat-Shield Coating',
    shortTitle: '35mm AHEAD Ordnance & Thermal Coating',
    category: 'Defense & Aerospace',
    badge: 'DEFENSE • NDA SANITIZED',
    badgeTone: 'nda',
    clientLabel: 'Defense Programs & Roketsan',
    keySpec: '20mm–155mm // EX-PROOF',
    summary:
      'Turnkey robotic ammunition production lines (35mm AHEAD & small/medium calibers) alongside robotic thermal-barrier coating cells for high-speed ordnance.',
    schematic: 'ordnance',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Caliber Scope', value: 'Small / Medium & 35mm AHEAD' },
      { label: 'Compliance', value: 'Zero-Spark / Energetic Safety' },
      { label: 'Process', value: 'Robotic Handling & Thermal Coating' },
      { label: 'Validation', value: 'Full OLP Simulation → On-Site SAT' },
    ],
    leadershipAndHandsOn:
      'Led cross-functional mechanical, electrical, and robotics teams while staying hands-on across mechanical fixture design, shop-floor build reviews, and commissioning of turnkey ordnance production and Roketsan high-speed heat-shield coating systems.',
    challenge:
      'Energetic and high-explosive manufacturing environments require strict zero-spark safety compliance, tight ballistic dimensional tolerances, and deterministic repeatability. Thermal barrier coating on aerodynamic profiles demands tightly controlled, uniform layer thickness across complex geometries.',
    approach:
      'Engineered explosion-proof robotic cells, custom precision indexing fixtures, and synchronized multi-axis coating trajectories verified via offline programming (OLP) and kinematic simulation before floor integration and commissioning.',
    references: [
      {
        label: 'Intecro Defence & Aerospace Portal',
        url: 'https://intecrodefenceaerospace.com/',
        note: 'Public overview of 35mm air-defense ordnance & rocket coating systems',
      },
      {
        label: 'Intecro Master Catalog Hub',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
        note: 'Official Defence & Aerospace digital catalogs',
      },
    ],
  },
  {
    id: 'composite-waam',
    code: 'SYS-02',
    title: 'Aerospace 9-Axis Composite Winding (TAI GÖKBEY) & Robotic WAAM',
    shortTitle: 'TAI GÖKBEY Composite Winding & WAAM',
    category: 'Defense & Aerospace',
    badge: 'AEROSPACE • PUBLIC REF',
    badgeTone: 'public',
    clientLabel: 'TUSAŞ (TAI) & Roketsan',
    keySpec: '9-AXIS FORCE-CTRL // WAAM',
    summary:
      'Domestic 9-axis tension- and force-controlled robotic composite filament winding for GÖKBEY helicopter rotor couplings, plus experimental welding & WAAM R&D cells.',
    schematic: 'composite-waam',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Kinematics', value: '9-Axis Synchronized Winding' },
      { label: 'Control Mode', value: 'Closed-Loop Tension & Force' },
      { label: 'Additive R&D', value: 'Robotic WAAM & Experimental Welding' },
      { label: 'Aerospace Part', value: 'Rotor Head Tension Links / Couplings' },
    ],
    leadershipAndHandsOn:
      'Directed and personally contributed to mechanical design, custom end-effector development, integration, and test commissioning for TAI GÖKBEY helicopter blade coupling winding systems alongside Roketsan experimental welding and WAAM R&D cells.',
    challenge:
      'Winding continuous composite fibers onto non-cylindrical flight-critical helicopter mandrels requires exact closed-loop fiber tension and synchronized 6-axis + external-axis kinematics. Robotic WAAM demands tightly controlled thermal input and multi-pass path precision to manage metallurgical distortion.',
    approach:
      'Integrated high-accuracy multi-axis robotic manipulators with custom tension-controlled winding heads and advanced arc-welding power sources, using SolidWorks and Visual Components OLP to verify collision-free trajectories and repeatable process parameters.',
    references: [
      {
        label: 'GÖKBEY Robotic Composite Technology (Intecro)',
        url: 'https://intecro.com.tr/tr/islerimiz_detay/in-the-production-of-domestic-helicopter-gokbey-robotic-based-domestic-composite-technology/',
        note: 'Official project case on TUSAŞ GÖKBEY composite winding',
      },
      {
        label: 'Intecro Defence & WAAM Catalog Hub',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
        note: 'Includes MetalWorm WAAM & Defence catalogs',
      },
    ],
  },
  {
    id: 'ev-battery',
    code: 'SYS-03',
    title: 'Automated EV Battery Module & Pack Production Lines (Siro / Togg)',
    shortTitle: 'Siro / Togg EV Battery Production Lines',
    category: 'E-Mobility',
    badge: 'E-MOBILITY • VIDEO',
    badgeTone: 'video',
    clientLabel: 'Siro Energy (Togg Technology Campus)',
    keySpec: 'PROTOTYPE → MASS PROD',
    summary:
      'Led engineering as Head of Engineering at Intecro Emobility from initial prototype validation through automated mass-production battery module and pack lines.',
    schematic: 'ev-battery',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Role', value: 'Head of Engineering (Intecro Emobility)' },
      { label: 'Scope', value: 'Battery Module & Pack Assembly Lines' },
      { label: 'Lifecycle', value: 'Prototype Validation → Full Rollout' },
      { label: 'Facility', value: 'Siro Battery Technology Center (Gemlik)' },
    ],
    leadershipAndHandsOn:
      'As Head of Engineering at Intecro Emobility, directed mechanical and electrical hardware teams while staying hands-on from early prototype tooling and DFM through shop-floor integration and commissioning of automated module and pack lines.',
    challenge:
      'High-voltage EV battery assembly combines stringent thermal and electrical safety interlocks, heavy pack payloads, high-throughput takt times, and micron-to-millimeter mechanical alignment tolerances across multi-station production lines.',
    approach:
      'Architected modular, scalable assembly stations combining multi-axis industrial robots, precision conveyance, automated joining, and end-of-line quality verification—creating a clean bridge from prototype R&D into high-volume manufacturing.',
    youtubeEmbed: {
      videoId: 'LYWWL3aex0g',
      title: 'Intecro Electromobility — Siro Battery Module & Pack Production',
      caption: 'Official Intecro Electromobility video featuring the Siro Battery Technology Center lines.',
    },
    references: [
      {
        label: 'Anadolu Agency — English Press Coverage',
        url: 'https://www.aa.com.tr/en/turkiye/turkiye-uses-next-gen-industrial-robots-in-defense-production/3659766',
        note: 'Highlights Intecro’s role establishing Siro’s battery lines',
      },
      {
        label: 'Intecro Electromobility Video (YouTube)',
        url: 'https://www.youtube.com/watch?v=LYWWL3aex0g',
      },
    ],
  },
  {
    id: 'wagon-120m',
    code: 'SYS-04',
    title: '120-Meter Multi-Robot Aluminum Wagon Welding Line (TÜRASAŞ)',
    shortTitle: '120m Aluminum Wagon Welding Line',
    category: 'Heavy Industry',
    badge: 'RAIL / HEAVY • VIDEO',
    badgeTone: 'video',
    clientLabel: 'TÜRASAŞ (Railcar Manufacturing)',
    keySpec: '120M SPAN // MULTI-ROBOT',
    summary:
      'Massive 120-meter automated multi-robot gantry welding system engineered for full-length aluminum railway wagon bodies, side panels, and roof assemblies.',
    schematic: 'wagon-120m',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Line Length', value: '120 Meters (Full Railcar Span)' },
      { label: 'Material', value: 'Structural Aluminum Extrusions' },
      { label: 'Architecture', value: 'Multi-Robot Synchronized Gantries' },
      { label: 'Sensing', value: 'Real-Time Seam Tracking & Control' },
    ],
    leadershipAndHandsOn:
      'Oversaw overall system architecture while directly participating in mechanical design reviews, heavy fabrication coordination, mechanical assembly, and on-site commissioning of the 120-meter aluminum railcar welding line.',
    challenge:
      'Welding full-length aluminum railcar extrusions across a 120-meter footprint introduces substantial thermal expansion, structural deflection, datum alignment drift, and multi-robot collision/synchronization complexity.',
    approach:
      'Engineered heavy-duty precision linear tracks and overhead gantry kinematics integrated with adaptive seam-tracking sensors and specialized aluminum welding processes to sustain consistent penetration and dimensional accuracy end to end.',
    youtubeEmbed: {
      videoId: '6y97DXiZ7IU',
      title: 'Intecro Robotic Welding — Rail Systems & Wagon Industry Reference',
      caption: 'Public Intecro Rail & Wagon robotic welding showcase illustrating comparable gantry and railcar welding architecture.',
    },
    references: [
      {
        label: 'Intecro Wagon & Rail Systems Page',
        url: 'https://intecro.com.tr/tr/wagon-industry-and-rail-systems/',
        note: 'Public overview of large-span aluminum & steel railcar lines',
      },
      {
        label: 'Intecro Rail Robotic Welding (YouTube)',
        url: 'https://www.youtube.com/watch?v=6y97DXiZ7IU',
      },
    ],
  },
  {
    id: 'gantry-12axis',
    code: 'SYS-05',
    title: '12-Axis Coordinated Robotic Gantry System (U.S. Energy Sector)',
    shortTitle: '12-Axis Overhead Gantry (U.S. Deployment)',
    category: 'Heavy Industry',
    badge: 'U.S. DEPLOYMENT • NDA',
    badgeTone: 'nda',
    clientLabel: 'Major U.S. Energy & Heavy Industrial Manufacturer (NDA)',
    keySpec: '12-AXIS // U.S. STANDARDS',
    summary:
      'Custom 12-axis coordinated overhead robotic gantry welding system engineered for heavy structural energy-sector fabrication and deployed in the United States.',
    schematic: 'gantry-12axis',
    lifecycleTags: ['Design', 'DFM', 'Assembly', 'Commissioning'],
    specs: [
      { label: 'Kinematics', value: '12-Axis Coordinated Overhead Gantry' },
      { label: 'Deployment', value: 'United States Industrial Facility' },
      { label: 'Application', value: 'Heavy Thick-Plate Structural Welding' },
      { label: 'Disclosure', value: 'Client Anonymized (NDA Compliant)' },
    ],
    leadershipAndHandsOn:
      'Led technical architecture, cross-border U.S./EMEA engineering coordination, and hands-on mechanical and kinematic validation from gantry design through integration and U.S. deployment strategy.',
    challenge:
      'Coordinating 12 synchronized axes across massive, thick-walled heavy-industrial weldments while satisfying strict U.S. industrial safety, metallurgical quality, and uptime expectations.',
    approach:
      'Combined rigid overhead multi-axis gantry mechanics with synchronized external axes and thorough offline kinematic simulation to eliminate manual weld bottlenecks and guarantee repeatable heavy-plate weld quality.',
    references: [
      {
        label: 'Intecro Heavy Industrial & Gantry Hub',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
        note: 'Comparable heavy gantry architectures (client details withheld under NDA)',
      },
    ],
  },
  {
    id: 'metalg-robital',
    code: 'SYS-06',
    title: 'Indigenous 6-Axis Robot Arm (MetalG R2020) & Robital Peripherals',
    shortTitle: '6-Axis Robot Arm & Robital Positioners',
    category: 'R&D',
    badge: 'R&D PRODUCT • PUBLIC REF',
    badgeTone: 'public',
    clientLabel: 'Intecro R&D / MetalG Robotics / Robital',
    keySpec: '6-AXIS // ±0.05 MM',
    summary:
      'Hands-on mechanical design of Intecro’s TÜBİTAK-backed indigenous 6-axis industrial manipulator prototype and continuous DFM engineering of standardized Robital positioners.',
    schematic: 'metalg-robital',
    lifecycleTags: ['Design', 'DFM', 'Assembly'],
    specs: [
      { label: 'Manipulator', value: 'MetalG R2020 (6-Axis, 10 kg Payload)' },
      { label: 'Repeatability', value: '±0.05 mm (~150 kg Structure)' },
      { label: 'Peripherals', value: 'Robital Rotary & Drop-Center Positioners' },
      { label: 'Focus', value: 'Kinematics, Gearbox Integration & DFM' },
    ],
    leadershipAndHandsOn:
      'Contributed directly to mechanical CAD design, structural iteration, and prototyping of Intecro’s indigenous 6-axis industrial robot arm (MetalG R2020) while leading ongoing design and manufacturability improvements across the Robital line of positioners, sliders, and external axes.',
    challenge:
      'Productizing an industrial robot arm and heavy-payload external axes from scratch demands balancing casting/machining stiffness, backlash-free gearbox integration, payload-to-weight ratios, serviceability, and repeatable batch manufacturing cost.',
    approach:
      'Executed detailed SolidWorks/NX mechanical design, kinematic and structural validation, and iterative DFM refinements with fabrication partners to turn bespoke project hardware into repeatable commercial product lines.',
    references: [
      {
        label: 'Robital Rotary Positioners (Official)',
        url: 'https://robital.com/rp-series-rotary-positioners/',
        note: 'Standardized rotary & multi-axis robotic positioner series',
      },
      {
        label: 'Intecro Digital Catalogs (MetalG R2020 & Robital)',
        url: 'https://www.intecro.com.tr/marka/kataloglar/',
        note: 'Official product catalogs for MetalG R2020 and Robital',
      },
    ],
  },
];
