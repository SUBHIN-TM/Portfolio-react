export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

// Mirrors the Experience section of "Subhin TM - Full Stack Developer CV".
export const experience: ExperienceItem[] = [
  {
    period: 'Jul 2024 — Present',
    role: 'MERN Stack Developer',
    company: 'Interval Learning',
    location: 'Malappuram, Kerala',
    summary:
      'Building and running the company’s internal platforms and client-facing learning apps, end to end.',
    highlights: [
      'Employee portal (React, Node.js, MySQL) running attendance, tasks and operations for 300+ employees',
      'Student and learning apps in React and Next.js, with ApexCharts dashboards, lazy loading and code splitting',
      'Rules-based client interaction system and a grievance portal with single sign-on via secure token handoff',
      'Dynamic form builder (Redux Toolkit, MUI Data Grid, Formik, Yup) that replaced paid form tools',
      'Department-based real-time chat over Socket.IO with automatic group creation',
      'Reusable REST APIs and JWT authentication across platforms; deploy and maintain apps on Contabo Linux VPS',
      'Pregnancy and parenting web app in a Next.js, TypeScript and Tailwind monorepo with Zod and TanStack Query',
      'Mentor junior developers and coordinate tasks for delivery',
    ],
  },
  {
    period: 'Jul 2023 — Jul 2024',
    role: 'MERN Stack Intern',
    company: 'Self Stack',
    location: 'Calicut, Kerala',
    summary: 'Built full-stack customer-facing platforms from design to deployment.',
    highlights: [
      'E-commerce platform (Node.js, Express, MongoDB) with Razorpay payments, order workflows and invoicing',
      'Automated notifications across the order lifecycle',
      'Cinema ticket booking app with seat locking to prevent double bookings, cancellations and email confirmations',
      'Social blogging platform with posts, likes, comments, sharing and Google OAuth login',
    ],
  },
];
