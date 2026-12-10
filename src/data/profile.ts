export const PROFILE = {
  name: 'Oytun Uğurel',
  brandMark: 'OYTUN UĞUREL',
  brandSub: 'ROBOTICS // ENG',
  headline: 'Industrial Robotics Leader Who Still Builds on the Shop Floor.',
  roleTitle: 'CTO & VP of Engineering — Industrial Robotics & Automation',
  subheadline:
    'Mechanical Engineer with 11+ years taking turnkey robotic systems from blank-sheet SolidWorks concepts through DFM, shop-floor assembly, and on-site commissioning across Defense, Aerospace, E-Mobility, and Heavy Industry.',
  email: 'oytun.ugurel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/oytun-ugurel',
  linkedinLabel: 'linkedin.com/in/oytun-ugurel',
  location: 'US & EMEA Operations',
  availability:
    'Open to U.S. & global engineering leadership roles • Valid B1/B2 visa holder (available for on-site interviews) • EST-compatible hours',
  metrics: [
    {
      value: '11+',
      unit: 'YEARS',
      label: 'Industrial Robotics',
      detail: 'Concept Designer → VP → CTO',
    },
    {
      value: '6+',
      unit: 'SECTORS',
      label: 'Mission-Critical Domains',
      detail: 'Defense, Aerospace, EV, Rail, Energy',
    },
    {
      value: '120m',
      unit: 'MAX SPAN',
      label: 'Turnkey Line Scale',
      detail: 'Multi-robot & 12-axis gantries',
    },
    {
      value: 'FULL',
      unit: 'LIFECYCLE',
      label: 'Hands-On Ownership',
      detail: 'CAD → DFM → Build → Commission',
    },
  ],
};

export interface LifecycleStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    title: 'Concept & CAD Design',
    subtitle: 'ARCHITECTURE & KINEMATICS',
    description:
      'Translating complex manufacturing requirements into 3D mechanical layouts, custom tooling, reach/cycle simulations, and kinematic cell architecture.',
    tools: ['SolidWorks', 'Siemens NX', 'Visual Components', 'Robot OLP'],
  },
  {
    step: '02',
    title: 'Manufacturing & DFM',
    subtitle: 'BUILDABILITY & TOLERANCES',
    description:
      'Working directly with machine shops and fabrication teams on weldment distortion, GD&T tolerances, component sourcing, and cost-effective buildability.',
    tools: ['GD&T / DFM', 'Heavy Weldments', 'Precision Machining', 'BOM Control'],
  },
  {
    step: '03',
    title: 'Shop-Floor Assembly',
    subtitle: 'MECHANICAL & ROBOT INTEGRATION',
    description:
      'Standing beside mechanical and electrical engineers during mechanical assembly, alignment of external axes/positioners, and cell safety integration.',
    tools: ['6–12 Axis Cells', 'Positioners', 'End-of-Arm Tooling', 'Safety PLC'],
  },
  {
    step: '04',
    title: 'On-Site Commissioning',
    subtitle: 'DEBUGGING & TURNKEY HANDOVER',
    description:
      'Leading factory acceptance tests (FAT), on-site installation, seam/path tuning, cycle-time optimization, and production ramp-up handover.',
    tools: ['FAT / SAT', 'Cycle Tuning', 'Process Validation', 'Production Ramp'],
  },
];
