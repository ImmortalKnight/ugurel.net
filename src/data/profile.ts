export const PROFILE = {
  name: 'Oytun Uğurel',
  brandMark: 'OYTUN UĞUREL',
  brandSub: 'MECHANICAL & ROBOTICS',
  roleTitle: 'Mechanical Engineer · CTO & VP of Engineering',
  subheadline:
    '11+ years designing, building, and commissioning industrial robotic systems across defense, aerospace, EV battery manufacturing, and heavy industry. I started in concept CAD and grew into leading engineering teams—while staying directly involved in SolidWorks, shop-floor assembly, and on-site commissioning.',
  email: 'oytun.ugurel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/oytun-ugurel',
  linkedinLabel: 'linkedin.com/in/oytun-ugurel',
  location: 'Chicago / Ankara / Bursa',
  availability:
    'Open to engineering leadership roles in the U.S. & globally · Valid B1/B2 visa (available for on-site interviews) · EST-compatible hours',
  metrics: [
    {
      value: '11+ yrs',
      label: 'Industrial robotics & automation',
      detail: 'Concept Designer → PM → VP → CTO',
    },
    {
      value: '6 sectors',
      label: 'Defense, aerospace, EV, rail, energy',
      detail: 'Custom cells & turnkey lines',
    },
    {
      value: '120 m',
      label: 'Largest automated welding span',
      detail: 'Multi-robot & 12-axis gantries',
    },
    {
      value: 'End-to-end',
      label: 'Hands-on across every stage',
      detail: 'CAD · DFM · Assembly · Commissioning',
    },
  ],
};

export interface LifecycleStage {
  step: string;
  title: string;
  description: string;
  tools: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    title: 'Design & Simulation',
    description:
      'Turning rough manufacturing requirements into 3D mechanical layouts, tooling concepts, reach studies, and kinematic simulations.',
    tools: 'SolidWorks · Siemens NX · Visual Components · Robot OLP',
  },
  {
    step: '02',
    title: 'Manufacturing & DFM',
    description:
      'Working through machining tolerances, weldment distortion, and assembly clearances directly with fabricators and machine shops.',
    tools: 'GD&T · Heavy Weldments · Precision Machining · BOMs',
  },
  {
    step: '03',
    title: 'Mechanical Assembly',
    description:
      'Working alongside mechanical and electrical engineers on the shop floor during cell build, external-axis alignment, and safety integration.',
    tools: '6–12 Axis Cells · Positioners · EOAT · Safety PLCs',
  },
  {
    step: '04',
    title: 'On-Site Commissioning',
    description:
      'Running factory acceptance tests, troubleshooting on the customer floor, dialing in paths and cycle times, and handing over working lines.',
    tools: 'FAT / SAT · Path & Seam Tuning · Production Handover',
  },
];
