/**
 * WORKSHOP & SIDE PROJECTS ("THE LAB")
 * ------------------------------------
 * Add new hobby builds here.
 * To add a photo later, place the file in `public/lab/` and set `image: './lab/filename.jpg'`.
 */

export type LabCategory =
  | 'All'
  | 'Fabrication'
  | 'AI & Automation'
  | 'Networking & Homelab'
  | 'Electronics';

export type LabSchematicKind =
  | 'fdm'
  | 'local-ai'
  | 'home-auto'
  | 'mikrotik'
  | 'python'
  | 'homelab'
  | 'electronics'
  | 'machining'
  | 'github';

export interface LabProject {
  id: string;
  tag: string;
  featured: boolean;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  summary: string;
  details: string;
  stack: string[];
  /** Optional relative path in public/ (e.g. './lab/printer-rig.jpg') */
  image?: string;
  /** Optional GitHub repo or writeup link */
  link?: string;
  linkLabel?: string;
  schematicKind: LabSchematicKind;
}

export const LAB_PROJECTS: LabProject[] = [
  // --- FEATURED 4 (shown by default in "All") ---
  {
    id: 'cad-3d-printing',
    tag: '01',
    featured: true,
    title: 'Functional 3D Printing',
    category: 'Fabrication',
    summary:
      'Modeling and printing mechanical brackets, alignment jigs, enclosures, and replacement parts straight from SolidWorks.',
    details:
      'Mostly practical parts rather than trinkets—tuning print orientation, clearances, and heat-set inserts for workshop fixtures, PC hardware, and cycling gear.',
    stack: ['SolidWorks', 'FDM 3D Printing', 'CAD Tolerances'],
    schematicKind: 'fdm',
  },
  {
    id: 'local-home-ai',
    tag: '02',
    featured: true,
    title: 'Local Home AI Stack',
    category: 'AI & Automation',
    summary:
      'Self-hosted Ollama server running recent open models, multimodal image/video experiments, local TTS/STT voice pipelines, and agentic tools.',
    details:
      'Testing local models (such as Qwen-family models and multimodal vision/audio pipelines) wired into Open WebUI, OpenCode, and agentic coding workflows on local hardware.',
    stack: ['Ollama', 'Open WebUI', 'OpenCode', 'Multimodal · TTS/STT'],
    schematicKind: 'local-ai',
  },
  {
    id: 'home-automation',
    tag: '03',
    featured: true,
    title: 'Home Automation',
    category: 'AI & Automation',
    summary:
      'Local-first smart home routines, sensors, and control logic built to run reliably without cloud lock-in.',
    details:
      'Applying simple deterministic state logic and sensor triggers at home so lights, climate, and monitoring stay fast and predictable offline.',
    stack: ['Home Automation', 'Local Sensors', 'State Logic'],
    schematicKind: 'home-auto',
  },
  {
    id: 'mikrotik-networking',
    tag: '04',
    featured: true,
    title: 'MikroTik Networking',
    category: 'Networking & Homelab',
    summary:
      'Segmented home network architecture running on MikroTik RouterOS with VLANs, firewall rules, and remote VPN access.',
    details:
      'Hands-on routing, VLAN isolation for IoT and lab gear, WireGuard tunnels, and network troubleshooting without relying on consumer black-box routers.',
    stack: ['MikroTik RouterOS', 'VLANs', 'WireGuard VPN'],
    schematicKind: 'mikrotik',
  },

  // --- ADDITIONAL 4 (revealed via "Show more" or category filters) ---
  {
    id: 'python-scripting',
    tag: '05',
    featured: false,
    title: 'Python Utility Scripts',
    category: 'AI & Automation',
    summary:
      'Small Python tools and automation scripts written to cut out repetitive file, data, and workflow chores.',
    details:
      'Quick single-purpose utilities for parsing data, automating local tasks, and gluing APIs or local services together.',
    stack: ['Python', 'CLI Tools', 'Automation'],
    schematicKind: 'python',
  },
  {
    id: 'self-hosted-homelab',
    tag: '06',
    featured: false,
    title: 'Self-Hosted Homelab',
    category: 'Networking & Homelab',
    summary:
      'Linux hosts, Docker containers, and custom-built PC hardware running local services and experiments.',
    details:
      'Containerized services, storage/backups, hardware builds, cooling tweaks, and keeping local infrastructure tidy and reproducible.',
    stack: ['Linux', 'Docker', 'PC Hardware'],
    schematicKind: 'homelab',
  },
  {
    id: 'hobby-electronics',
    tag: '07',
    featured: false,
    title: 'Hobby Electronics',
    category: 'Electronics',
    summary:
      'Wiring up small microcontroller, sensor, and actuator prototypes on the bench.',
    details:
      'Soldering, reading schematics, debugging boards, and testing low-voltage control rigs for small personal projects.',
    stack: ['Microcontrollers', 'Sensors', 'Bench Diagnostics'],
    schematicKind: 'electronics',
  },
  {
    id: 'manual-machining',
    tag: '08',
    featured: false,
    title: 'Benchtop Machining',
    category: 'Fabrication',
    summary:
      'Turning and milling simple metal brackets, spacers, and fixtures when 3D-printed plastic is not enough.',
    details:
      'Staying hands-on with manual machining tolerances, cutting feeds, and real metal stock keeps DFM judgment grounded.',
    stack: ['Machining', 'Fixtures', 'Metalwork'],
    schematicKind: 'machining',
  },
  {
    id: 'github-repositories',
    tag: '09',
    featured: false,
    title: 'GitHub Repositories',
    category: 'AI & Automation',
    summary:
      'Check my GitHub repositories for other software projects, small utilities, configs, and ongoing experiments.',
    details:
      'Public repos for personal software tools, scripts, and experiments—including the source for this site and other side builds as I clean them up and publish them.',
    stack: ['GitHub', 'Software Projects', 'Utilities'],
    link: 'https://github.com/ImmortalKnight',
    linkLabel: 'GitHub',
    schematicKind: 'github',
  },
];
