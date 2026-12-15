export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  concurrent?: boolean;
  concurrentNote?: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'cto-us',
    role: 'Chief Technology Officer',
    company: 'Intecro Robotics Inc.',
    location: 'Chicago, IL',
    period: 'Oct 2024 – Oct 2025',
    duration: '1 yr',
    summary:
      'Set technical direction for U.S. operations, handled client-facing engineering architecture, and coordinated cross-border project execution.',
    highlights: [
      'First technical point of contact for U.S. customers evaluating custom robotic cells and gantry systems.',
      'Led architecture and engineering coordination between Chicago and Ankara for U.S. deployments, including a 12-axis gantry welding line.',
      'Built practical short-term technical roadmaps to support U.S. industrial automation projects.',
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
    concurrentNote: 'Concurrent group role alongside VP of Engineering',
    summary:
      'Led mechanical and electrical engineering teams building EV battery assembly lines and e-mobility charging hardware.',
    highlights: [
      'Took automated battery module and pack lines at Siro Energy (Togg campus) from prototype setups into mass production.',
      'Directed hardware development for specialized e-mobility infrastructure and automated charging systems.',
      'Stayed involved in fixture reviews, assembly debugging, and line commissioning.',
    ],
  },
  {
    id: 'vp-engineering',
    role: 'VP of Engineering',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Sep 2019 – Dec 2024',
    duration: '5 yrs 4 mos',
    summary:
      'Managed mechanical, electrical, and robotics engineering teams delivering custom automation lines across defense, aerospace, rail, and heavy industry.',
    highlights: [
      'Standardized CAD-to-commissioning workflows across departments to cut rework and improve delivery consistency.',
      'Led engineering and worked hands-on across 35mm AHEAD ordnance lines, Roketsan coating & WAAM cells, TAI GÖKBEY composite winding, and the TÜRASAŞ 120m wagon line.',
      'Contributed to R&D productization for the MetalG R2020 6-axis robot prototype and Robital positioner lineup.',
    ],
  },
  {
    id: 'head-pm',
    role: 'Head of Project Management',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Feb 2017 – Sep 2019',
    duration: '2 yrs 8 mos',
    summary:
      'Managed budgets, schedules, resource planning, and technical delivery across concurrent robotic cell and turnkey line contracts.',
    highlights: [
      'Oversaw budget allocation, resource scheduling, and customer integration across concurrent defense and heavy industrial projects to maintain profitability and strict delivery milestones.',
      'Kept shop-floor build schedules, supplier lead times, and field commissioning aligned with contract milestones.',
    ],
  },
  {
    id: 'pm',
    role: 'Project Manager',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'May 2015 – Feb 2017',
    duration: '1 yr 10 mos',
    summary:
      'Ran custom robotic cell projects from kickoff through installation, acting as main technical contact between clients and engineering teams.',
    highlights: [
      'Coordinated design, build, and on-site commissioning of custom industrial robotic systems on schedule and within budget.',
      'Spent time directly on customer floors troubleshooting mechanical and integration issues during FAT/SAT.',
    ],
  },
  {
    id: 'concept-designer',
    role: 'Concept Designer',
    company: 'INTECRO ROBOTICS',
    location: 'Ankara, Türkiye',
    period: 'Nov 2014 – May 2015',
    duration: '7 mos',
    summary:
      'Built initial 3D cell layouts, kinematic configurations, and robotic tooling concepts to validate mechanical feasibility.',
    highlights: [
      'Modeled structural concepts, reach studies, and spatial constraints in SolidWorks and simulation software.',
      'Translated customer part drawings and cycle requirements into workable robotic cell proposals.',
    ],
  },
];

export const TECHNICAL_STACK = {
  engineering: [
    { name: 'SolidWorks', note: 'Preferred' },
    { name: 'Siemens NX', note: 'CAD' },
    { name: 'CATIA', note: 'CAD' },
    { name: 'AutoCAD', note: '2D Layouts' },
    { name: 'Visual Components', note: 'Simulation' },
    { name: 'Robot OLP', note: 'Offline Prog.' },
    { name: 'MS Visual Studio', note: 'Dev' },
    { name: 'Adobe Creative Suite', note: 'Visuals' },
    { name: 'Local LLMs / Agents', note: 'Workflows' },
  ],
  coreCompetencies: [
    'Cross-Discipline Engineering Leadership',
    'Mechanical & Tooling Design (DFM)',
    'Factory / Cell Layout & Simulation',
    'Robot Programming & Automation',
    '6–12+ Axis Kinematics & Gantries',
    'Robot & Cobot System Integration',
    'Shop-Floor Assembly & On-Site Commissioning',
  ],
  education: [
    {
      institution: 'Bilkent University',
      degree: 'B.S. Mechanical Engineering',
      period: '2009 – 2013',
      location: 'Ankara',
    },
    {
      institution: 'TED Ankara College',
      degree: 'International Baccalaureate (IB)',
      period: '2005 – 2009',
      location: 'Ankara',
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
      org: 'TUSAŞ Engine Industries Inc. (TEI)',
      period: 'Jun – Jul 2012',
      location: 'Eskişehir, Türkiye',
      detail:
        'Supported aerospace engine component R&D through stress analysis, structural testing, material data analysis, and experimental test setups.',
    },
    {
      role: 'Production Engineering Intern',
      org: 'FNSS Defense Systems',
      period: 'Aug – Sep 2011',
      location: 'Ankara, Türkiye',
      detail:
        'Assisted armored vehicle production engineering teams with mechanical component design, tooling layouts, design reviews, and assembly line optimization.',
    },
    {
      role: 'President & Founding Member',
      org: 'Bilkent Society of Mechanical Engineering',
      period: 'Mar 2010 – May 2013',
      location: 'Ankara, Türkiye',
      detail:
        'Co-founded and led the university’s ME student society; directed executive board operations, technical workshops, and industry networking events.',
    },
    {
      role: 'Director of Information Technologies',
      org: 'Model United Nations Turkey',
      period: 'Sep 2011 – Sep 2014',
      location: 'Ankara, Türkiye',
      detail:
        'Managed web infrastructure, server administration, organization-wide email accounts, and IT logistics for major multi-day national conferences.',
    },
  ],
};
