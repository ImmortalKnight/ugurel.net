/**
 * PERSONAL WORKSHOP / "THE LAB" DATA
 * ----------------------------------
 * Add new hobby, maker, coding, or homelab builds here.
 * To attach a real photo later, drop the image into `public/lab/` and set `image: './lab/my-build.jpg'`.
 */

export type LabCategory =
  | 'All'
  | 'Fabrication & CAD'
  | 'Automation & Code'
  | 'Homelab & Networking'
  | 'Electronics';

export interface LabProject {
  id: string;
  tag: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  status: 'Active Bench' | 'Ongoing' | 'Iterative';
  summary: string;
  details: string;
  stack: string[];
  /** Optional relative path in public/ (e.g. './lab/printer-rig.jpg') */
  image?: string;
  /** Optional GitHub repo or writeup link */
  link?: string;
  schematicKind: 'fdm' | 'homelab' | 'home-auto' | 'electronics';
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'cad-3d-printing',
    tag: 'LAB-01',
    title: 'Functional 3D Printing & Shop Fixtures',
    category: 'Fabrication & CAD',
    status: 'Active Bench',
    summary:
      'Designing and printing precision mechanical brackets, alignment jigs, enclosures, and replacement parts directly from SolidWorks.',
    details:
      'Bridging industrial DFM habits with rapid desktop iteration—evaluating print orientation, threaded-insert strength, and tight clearance fits for practical workshop and cycling/hardware builds.',
    stack: ['SolidWorks', 'FDM Prototyping', 'Machining', 'Tolerance Tuning'],
    schematicKind: 'fdm',
  },
  {
    id: 'home-automation-python',
    tag: 'LAB-02',
    title: 'Home Automation & Python Utility Scripts',
    category: 'Automation & Code',
    status: 'Ongoing',
    summary:
      'Local-first smart home routines, telemetry logging, and small Python automation scripts built to eliminate repetitive daily friction.',
    details:
      'Applying industrial PLC/interlock thinking at home—combining reliable local state machines, sensor triggers, and lightweight Python tooling without cloud lock-in.',
    stack: ['Python', 'Home Automation', 'Local Telemetry', 'Scripting'],
    schematicKind: 'home-auto',
  },
  {
    id: 'mikrotik-homelab',
    tag: 'LAB-03',
    title: 'MikroTik Networking & Self-Hosted Homelab',
    category: 'Homelab & Networking',
    status: 'Active Bench',
    summary:
      'Segmented home network architecture on MikroTik RouterOS paired with Linux & Docker self-hosted services and custom PC hardware.',
    details:
      'Hands-on infrastructure experimentation covering VLAN segmentation, firewall policies, WireGuard VPN access, Dockerized self-hosting, and hardware troubleshooting.',
    stack: ['MikroTik RouterOS', 'Linux', 'Docker', 'PC Hardware'],
    schematicKind: 'homelab',
  },
  {
    id: 'hobby-electronics-machining',
    tag: 'LAB-04',
    title: 'Hobby Electronics, Sensors & Manual Machining',
    category: 'Electronics',
    status: 'Iterative',
    summary:
      'Tinkering with microcontrollers, sensors, actuators, and benchtop machining—keeping direct mechanical and electrical intuition sharp.',
    details:
      'Whether wiring a quick sensor rig, diagnosing a board, or turning metal parts on a manual machine, staying close to physical hardware keeps engineering judgment grounded.',
    stack: ['Hobby Electronics', 'Machining', 'Prototyping', 'Diagnostics'],
    schematicKind: 'electronics',
  },
];
