import { Wrench, ShieldCheck, Sparkles, Truck, type LucideIcon } from 'lucide-react';

export type Service = { title: string; short: string; description: string; image: string; icon: LucideIcon; bullets: string[] };

export const services: Service[] = [
  { title: 'Construction & General Building', short: 'Quality construction, building and property improvement solutions.', description: 'Construction-related solutions with an emphasis on quality workmanship, effective project execution and dependable service delivery for residential, commercial and other infrastructure requirements.', image: '/construction.jpg', icon: Wrench, bullets: ['General building and property improvement', 'Project-focused execution and coordination', 'Quality workmanship and attention to detail'] },
  { title: 'Sanitation & Mobile Toilets', short: 'Practical sanitation solutions and temporary toilet facilities.', description: 'Sanitation services that promote cleanliness and suitable sanitary conditions, including mobile toilet facilities for events, industrial operations and other temporary requirements.', image: '/sanitation.jpg', icon: ShieldCheck, bullets: ['Mobile toilet facilities', 'Event and temporary-site sanitation', 'Industrial and operational sanitation support'] },
  { title: 'Industrial Cleaning', short: 'Cleaning support for organised, hygienic operational environments.', description: 'Industrial cleaning services aimed at maintaining clean, hygienic and organised working environments, including industrial and operational facilities.', image: '/cleaning.jpg', icon: Sparkles, bullets: ['Industrial facility cleaning', 'Operational-area cleaning support', 'Hygiene-focused service delivery'] },
  { title: 'Supply & Delivery', short: 'Dependable sourcing, coordination and timely delivery.', description: 'Supply and delivery services designed to meet client and project requirements, with an emphasis on dependable sourcing, coordination and timely delivery.', image: '/delivery.jpg', icon: Truck, bullets: ['Project-related sourcing', 'Supply coordination', 'Timely delivery to client requirements'] },
];

export const values = [
  ['Professionalism & Integrity', 'Conducting business with honesty, accountability and professional standards.'],
  ['Quality Workmanship', 'Maintaining high standards across construction, building and maintenance-related activities.'],
  ['Reliability & Consistency', 'Delivering dependable services and maintaining strong client relationships.'],
  ['Customer Satisfaction', 'Prioritising client requirements and providing practical solutions that meet expectations.'],
  ['Safety & Compliance', 'Promoting safe working environments and adhering to applicable industry requirements.'],
  ['Efficiency & Productivity', 'Applying effective planning, coordination and resource management to achieve project objectives.'],
];

export const phonePrimary = '+27 68 368 8547';
export const phoneSecondary = '+27 73 849 2853';
export const whatsapp = '27683688547';
