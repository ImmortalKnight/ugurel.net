export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  concurrent?: boolean;
  concurrentNote?: string;
  level: 'executive' | 'leadership' | 'engineering';
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'cto-us',
    role: 'Chief Technology Officer',
    company: 'Intecro Robotics Inc.',
    location: 'Chicago, IL, USA',
    period: 'Oct 2024 – Oct 2025',
    duration: '1 yr',
    level: 'executive',
    summary:
      'Directed U.S. & global technology vision, cross-border engineering strategy, and served as primary technical authority for U.S. industrial automation deployments.',
    highlights: [
      'Defined short- and mid-term technical roadmaps to expand turnkey robotic systems into the U.S. market.',
      'Led cross-border technical architecture for heavy-industrial U.S. deployments including 12-axis robotic gantry systems.',
      'Served as first technical point of contact for U.S. clients, bridging executive leadership with hands-on mechanical and cell-level feasibility.',
    ],
  },
  {
    id: 'head-emobility',
    role: 'Head of Engineering',
    company: 'Intecro Emobility',
    location: 'Bursa, Türkiye',
    period: 'Apr 2022 – Jan 2025',
    duration: '2 yrs 10 mos',
    concurrent: true,
    concurrentNote: 'Concurrent Intecro Group leadership alongside VP of Engineering',
    level: 'executive',
    summary:
      'Directed mechanical and electrical hardware engineering for EV battery production lines and e-mobility charging infrastructure from prototype to mass rollout.',
    highlights: [
      'Led prototype-to-mass-production automated battery module and pack lines at the Siro Battery Technology Center (Togg ecosystem).',
      'Built multidisciplinary mechanical & electrical hardware workflows for specialized e-mobility infrastructure and automated charging systems.',
      'Stayed hands-on across fixture design, shop-floor build validation, and production commissioning.',
    ],
  },
  {
    id: 'vp-engineering',
    role: 'VP of Engineering',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Sep 2019 – Dec 2024',
    duration: '5 yrs 4 mos',
    level: 'executive',
    summary:
      'Led multi-disciplinary mechanical, electrical, and robotics engineering departments executing high-complexity turnkey systems across Defense, Aerospace, Rail, and Heavy Industry.',
    highlights: [
      'Standardized design-to-delivery engineering workflows (CAD → DFM → Assembly → Commissioning), boosting throughput and quality consistency.',
      'Directed flagship turnkey deliveries including 35mm AHEAD ordnance lines, Roketsan coating & WAAM cells, TAI GÖKBEY composite winding, and TÜRASAŞ 120m wagon welding.',
      'Guided R&D productization for MetalG R2020 6-axis industrial robot prototypes and Robital standardized external axes/positioners.',
    ],
  },
  {
    id: 'head-pm',
    role: 'Head of Project Management',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Feb 2017 – Sep 2019',
    duration: '2 yrs 8 mos',
    level: 'leadership',
    summary:
      'Oversaw end-to-end lifecycle execution, budgets, resource scheduling, and on-site delivery milestones for turnkey robotic manufacturing lines.',
    highlights: [
      'Managed cross-functional engineering teams and client integration across multiple concurrent defense and industrial automation contracts.',
      'Balanced technical scope, fabrication schedules, and shop-floor assembly readiness to protect margins and strict delivery milestones.',
    ],
  },
  {
    id: 'pm',
    role: 'Project Manager',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'May 2015 – Feb 2017',
    duration: '1 yr 10 mos',
    level: 'leadership',
    summary:
      'Coordinated engineering, fabrication, assembly, and field commissioning of custom robotic cells as primary technical liaison between clients and engineering teams.',
    highlights: [
      'Delivered custom robotic welding and automation systems on schedule and within budget.',
      'Worked directly on-site during installation, debugging, and customer factory acceptance tests.',
    ],
  },
  {
    id: 'concept-designer',
    role: 'Concept Designer',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Nov 2014 – May 2015',
    duration: '7 mos',
    level: 'engineering',
    summary:
      'Engineered initial 3D structural layouts, kinematic cell configurations, and robotic tooling concepts to validate mechanical feasibility and spatial constraints.',
    highlights: [
      'Built 3D CAD concept models and reach/cycle-time studies in SolidWorks and simulation environments.',
      'Translated raw customer manufacturing requirements into buildable robotic cell architectures.',
    ],
  },
];

export const TECHNICAL_STACK = {
  engineering: [
    { name: 'SolidWorks', tag: 'Preferred' },
    { name: 'Siemens NX', tag: 'CAD' },
    { name: 'CATIA', tag: 'CAD' },
    { name: 'AutoCAD', tag: '2D / Layouts' },
    { name: 'Visual Components', tag: 'Simulation' },
    { name: 'Robot OLP Software', tag: 'Offline Prog' },
    { name: 'MS Visual Studio', tag: 'Dev' },
    { name: 'Adobe Creative Suite', tag: 'Docs / Visuals' },
  ],
  coreCompetencies: [
    'Cross-Discipline Team Leadership',
    'Mechanical & Tooling Design (DFM)',
    'Factory / Cell Configuration & Simulation',
    '6-Axis to 12-Axis Kinematics & Gantries',
    'Robot / Cobot System Integration',
    'Turnkey FAT / SAT & Commissioning',
  ],
  education: [
    {
      institution: 'Bilkent University',
      degree: 'B.S., Mechanical Engineering',
      period: '2009 – 2013',
      location: 'Ankara, Türkiye',
    },
    {
      institution: 'TED Ankara College',
      degree: 'International Baccalaureate (IB) Programme',
      period: '2005 – 2009',
      location: 'Ankara, Türkiye',
    },
  ],
  languages: [
    { language: 'English', level: 'Native / Bilingual' },
    { language: 'Turkish', level: 'Native / Bilingual' },
    { language: 'French', level: 'Limited Working' },
  ],
  foundations: [
    {
      role: 'R&D Engineering Intern',
      org: 'TUSAŞ Engine Industries (TEI)',
      period: 'Jun – Jul 2012',
      detail: 'Aerospace engine component stress analysis, structural testing, and experimental validation.',
    },
    {
      role: 'Production Engineering Intern',
      org: 'FNSS Defense Systems',
      period: 'Aug – Sep 2011',
      detail: 'Armored vehicle mechanical component design, tooling layouts, and assembly line optimization.',
    },
    {
      role: 'President & Founding Member',
      org: 'Bilkent Society of Mechanical Engineering',
      period: '2010 – 2013',
      detail: 'Co-founded the university’s flagship ME society; led technical workshops and industry partnerships.',
    },
    {
      role: 'Director of Information Technologies',
      org: 'Model United Nations Turkey',
      period: '2011 – 2014',
      detail: 'Managed web infrastructure, servers, and IT logistics for major multi-day national conferences.',
    },
  ],
};
