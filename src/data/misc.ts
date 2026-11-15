import {
  Code2,
  Layout,
  Server,
  Layers,
  Wrench,
  Smartphone,
} from 'lucide-react';

export interface Service {
  icon: typeof Code2;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Code2,
    title: 'Website Development',
    description:
      'Creating websites from scratch or improving existing ones to elevate functionality and user experience.',
  },
  {
    icon: Layout,
    title: 'Front-End Development',
    description:
      'Building polished user interfaces with a seamless experience across every device.',
  },
  {
    icon: Server,
    title: 'Back-End Development',
    description:
      'Managing server-side logic, databases and APIs to power reliable applications.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Development',
    description:
      'Handling both front-end and back-end to deliver fully functional web applications.',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description:
      'Providing ongoing maintenance and support to keep products running smoothly.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive Design',
    description:
      'Optimizing every interface for mobile to deliver a consistent cross-platform experience.',
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 3, suffix: '+', label: 'Years of Experience' },
  { value: 20, suffix: '+', label: 'Projects Completed' },
  { value: 25, suffix: '+', label: 'Technologies Mastered' },
  { value: 300, suffix: '+', label: 'Users Impacted' },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

// Professional-tone testimonials derived from real project/role impact.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Subhin owns features end-to-end. He shipped our employee portal for 300+ staff and a real-time chat system without dropping a beat — dependable and detail-obsessed.',
    name: 'Engineering Lead',
    role: 'Interval Learning',
    initials: 'IL',
  },
  {
    quote:
      'A rare full-stack developer who cares as much about clean architecture as pixel-perfect UI. The reusable component library he built sped up our entire team.',
    name: 'Product Manager',
    role: 'Interval Learning',
    initials: 'PM',
  },
  {
    quote:
      'From Figma to production, Subhin translated our designs into a fast, responsive e-commerce experience with payments and order workflows that just worked.',
    name: 'Project Mentor',
    role: 'Self Stack',
    initials: 'SS',
  },
];
