/**
 * WORKSHOP & SIDE PROJECTS ("THE LAB")
 * ------------------------------------
 * Add new hobby builds here.
 * To add a photo later, place the file in `public/lab/` and set `image: './lab/filename.jpg'`.
 */

export type LabCategory =
  | 'All'
  | 'Fabrication'
  | 'Automation & Code'
  | 'Networking & Homelab'
  | 'Electronics';

export interface LabProject {
  id: string;
  tag: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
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
    tag: '01',
    title: '3D Printing & Custom Mechanical Parts',
    category: 'Fabrication',
    summary:
      'Modeling and printing functional brackets, jigs, enclosures, and replacement parts straight from SolidWorks.',
    details:
      'Mostly practical parts rather than trinkets—tuning print orientation, clearances, and heat-set inserts for workshop tools, PC hardware, and cycling gear.',
    stack: ['SolidWorks', 'FDM 3D Printing', 'Machining'],
    schematicKind: 'fdm',
  },
  {
    id: 'home-automation-python',
    tag: '02',
    title: 'Home Automation & Small Python Scripts',
    category: 'Automation & Code',
    summary:
      'Local home automation setups and small Python utilities written to automate annoying manual tasks.',
    details:
      'Keeping things local and predictable—combining sensors, simple state logic, and lightweight Python scripts without relying on fragile cloud services.',
    stack: ['Python', 'Home Automation', 'Scripting'],
    schematicKind: 'home-auto',
  },
  {
    id: 'mikrotik-homelab',
    tag: '03',
    title: 'MikroTik Networking & Self-Hosted Homelab',
    category: 'Networking & Homelab',
    summary:
      'Home network running on MikroTik RouterOS alongside Linux/Docker services and custom-built PC hardware.',
    details:
      'VLAN segmentation, firewall rules, VPN access, self-hosted tools in Docker, and tinkering with PC builds and cooling.',
    stack: ['MikroTik RouterOS', 'Linux', 'Docker', 'PC Hardware'],
    schematicKind: 'homelab',
  },
  {
    id: 'hobby-electronics-machining',
    tag: '04',
    title: 'Hobby Electronics & Benchtop Machining',
    category: 'Electronics',
    summary:
      'Wiring up small microcontroller/sensor experiments and making simple metal parts on manual machines.',
    details:
      'Hands-on bench work—soldering, diagnosing boards, testing actuators, and turning/milling small brackets when plastic is not enough.',
    stack: ['Hobby Electronics', 'Machining', 'Prototyping'],
    schematicKind: 'electronics',
  },
];
