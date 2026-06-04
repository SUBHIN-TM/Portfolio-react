export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'MERN Stack Developer',
    company: 'Interval Learning',
    location: 'Malappuram, Kerala',
    summary:
      'Owning end-to-end development of 4+ production applications powering the company’s internal and student-facing operations.',
    highlights: [
      'Built Employee Portal serving 300+ employees',
      'Shipped Student Portal, Grievance system & company-wide Custom Form Builder',
      'Engineered an internal Socket.IO chat supporting 200+ concurrent users',
      'Authored a reusable Material-UI component library & JWT-secured REST APIs',
      'Deploy & maintain Contabo VPS production servers',
    ],
  },
  {
    period: '2023 — 2024',
    role: 'MERN Stack Developer Intern',
    company: 'Self Stack',
    location: 'Calicut, Kerala',
    summary:
      'Delivered full-featured customer-facing platforms from Figma mockups to production.',
    highlights: [
      'E-Commerce platform with Razorpay payments, order workflows & invoicing',
      'Automated notification system across the order lifecycle',
      'Cinema Ticket Booking app with real-time seat-locking',
      'Social Blogging platform with Google OAuth',
      'Translated Figma designs into pixel-accurate, responsive interfaces',
    ],
  },
];
