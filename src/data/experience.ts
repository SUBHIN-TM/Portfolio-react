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
    period: 'Jul 2024 — Present',
    role: 'MERN Stack Developer',
    company: 'Interval Learning',
    location: 'Malappuram, Kerala',
    summary:
      'Owning end-to-end development of production applications powering the company’s internal and student-facing operations.',
    highlights: [
      'Employee portal (React, Node.js, MySQL) running attendance, tasks & operations for 300+ employees',
      'Student & learning apps in React and Next.js with lesson, progress and performance dashboards',
      'Dynamic form builder (Redux Toolkit, MUI Data Grid, Formik, Yup) that replaced paid form tools',
      'Department-based real-time chat over Socket.IO with automatic group creation',
      'Rules-based client interaction system and a grievance portal with single sign-on',
      'Parenting web app & admin panel in a Next.js + TypeScript monorepo with Zod and TanStack Query',
    ],
  },
  {
    period: 'Jul 2023 — Jul 2024',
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
