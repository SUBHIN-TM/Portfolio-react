/**
 * Portfolio projects, written as short case studies.
 *
 * Company projects are private, so they have no live/source links and use a
 * generated UI preview instead of a screenshot. To use a real screenshot,
 * drop a WebP into public/images/projects/ and set `image`.
 */

export type ProjectGroup = 'work' | 'building';

export type ProjectStatus = 'In production' | 'Completed' | 'Open source' | 'Shipped';

/** Which illustrated preview to draw when there is no screenshot. */
export type PreviewKind = 'hrms' | 'analytics' | 'form' | 'map' | 'mobile' | 'ai';

export interface Project {
  id: string;
  title: string;
  group: ProjectGroup;
  status: ProjectStatus;
  /** Where it was built, e.g. company name or "Personal project". */
  context: string;
  tagline: string;
  /** One or two sentences: the problem and what the product does. */
  summary: string;
  /** What I built — the concrete engineering. */
  built: string[];
  /** Outcome, when there is one worth stating. */
  impact?: string;
  tech: string[];
  featured?: boolean;
  image?: string;
  preview: PreviewKind;
  links: {
    live?: string;
    github?: string;
    video?: string; // LinkedIn embed URL
  };
}

export const projects: Project[] = [
  /* ------------------------------ Company work ----------------------------- */
  {
    id: 'hrms',
    title: 'Employee Portal & HRMS',
    group: 'work',
    status: 'In production',
    context: 'Interval Learning',
    tagline: 'Internal operations platform',
    summary:
      'The company’s central portal for attendance, task tracking and day-to-day operations, used by 300+ employees. It replaced manual Excel workflows with centralised modules.',
    built: [
      'Attendance, task-tracking and operations modules on React, Node.js and MySQL',
      'Reusable UI components and REST APIs that make each new module faster to ship',
      'Department-based real-time chat over Socket.IO with automatic group creation',
      'Rules-based client interaction system that generates staff task lists, plus a management progress dashboard',
      'Grievance ticketing portal with single sign-on via secure token handoff',
    ],
    impact: 'Digitalised operations for 300+ employees and automated staff follow-ups.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Socket.IO', 'JWT', 'Material UI'],
    featured: true,
    preview: 'hrms',
    links: {},
  },
  {
    id: 'student-portal',
    title: 'Student & Learning Portal',
    group: 'work',
    status: 'In production',
    context: 'Interval Learning',
    tagline: 'Client-facing learning apps',
    summary:
      'Student-facing apps for lessons, progress and performance tracking, with interactive dashboards for students and staff.',
    built: [
      'Interactive dashboards with ApexCharts for lesson progress and performance',
      'Built in React and Next.js with a responsive UI',
      'Lazy loading and code splitting (React.lazy, Next.js dynamic imports) to keep pages fast',
    ],
    tech: ['React', 'Next.js', 'ApexCharts', 'REST APIs'],
    preview: 'analytics',
    links: {},
  },
  {
    id: 'form-builder',
    title: 'Dynamic Form Builder',
    group: 'work',
    status: 'In production',
    context: 'Interval Learning',
    tagline: 'In-house replacement for paid form tools',
    summary:
      'A company-wide form builder: teams design forms, collect responses and export them, without sending data to third-party services.',
    built: [
      'Form designer with field validation using Formik and Yup',
      'Response management in MUI Data Grid with Excel and PDF export',
      'QR code scanning for on-site data capture',
      'Global state with Redux Toolkit',
    ],
    impact: 'Replaced paid third-party form services company-wide and kept data in-house.',
    tech: ['React', 'Redux Toolkit', 'MUI Data Grid', 'Formik', 'Yup'],
    preview: 'form',
    links: {},
  },
  {
    id: 'parenting-app',
    title: 'Pregnancy & Parenting App',
    group: 'work',
    status: 'In production',
    context: 'Interval Learning',
    tagline: 'Web app + admin panel',
    summary:
      'A pregnancy and parenting web app with an admin panel, built as a typed monorepo.',
    built: [
      'Next.js, TypeScript and Tailwind CSS in a monorepo shared by the app and admin panel',
      'Shared, Zod-validated types across the monorepo',
      'TanStack Query for server state and caching',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'TanStack Query'],
    preview: 'mobile',
    links: {},
  },

  /* ------------------------------ Own products ------------------------------ */
  {
    id: 'trackfleet',
    title: 'TrackFleet',
    group: 'building',
    status: 'Completed',
    context: 'Personal product',
    tagline: 'Multi-tenant vehicle tracking SaaS',
    summary:
      'School-bus tracking, designed to expand to hospitals and companies. Drivers stream live GPS, parents watch the bus on a live map and get boarded, dropped and no-show alerts.',
    built: [
      'Node.js/Express API with Prisma, PostgreSQL and Socket.IO for live location updates',
      'Multi-tenant data model: every query is isolated by tenant, trip events are append-only',
      'Admin, parent and super-admin web apps in React, Vite and MUI, with MapLibre maps and Recharts',
      'React Native (Expo) driver app with background location and boarding scans',
      'Safety “sweep check” that blocks ending a trip while any student is still on board',
    ],
    tech: ['React', 'React Native', 'MapLibre', 'Socket.IO', 'Prisma', 'PostgreSQL', 'Recharts'],
    featured: true,
    preview: 'map',
    links: { github: 'https://github.com/SUBHIN-TM/TrackFleet' },
  },
  {
    id: 'parppidam',
    title: 'Parppidam',
    group: 'building',
    status: 'Completed',
    context: 'Personal product',
    tagline: 'Stays, roommates & rentals',
    summary:
      'Find your next stay, roommate or rental space. Seekers and owners use the mobile app; the web app hosts the public site and the admin dashboard.',
    built: [
      'Express REST API on PostgreSQL with real-time chat over Socket.IO',
      'Media uploads behind a storage interface, using S3 presigned URLs',
      'Google sign-in alongside JWT authentication',
      'React Native (Expo) app with maps, and a Next.js (App Router, Tailwind) web app',
    ],
    tech: ['React Native', 'Next.js', 'Express', 'PostgreSQL', 'Socket.IO', 'AWS S3'],
    preview: 'mobile',
    links: { github: 'https://github.com/SUBHIN-TM/StaySpot' },
  },
  {
    id: 'rag',
    title: 'Local AI Document Q&A',
    group: 'building',
    status: 'Open source',
    context: 'Personal project',
    tagline: 'Private RAG pipeline',
    summary:
      'Ask questions about your PDFs and get answers from a local LLM. Nothing leaves the machine, so it works for private company documents.',
    built: [
      'Express API that parses PDFs and stores their embeddings in ChromaDB',
      'Retrieval-augmented answers generated by a local model running on Ollama',
    ],
    tech: ['Node.js', 'Express', 'Ollama', 'ChromaDB', 'RAG'],
    preview: 'ai',
    links: { github: 'https://github.com/SUBHIN-TM/Ollama-Ai-RAG' },
  },
  {
    id: 'shoezilla',
    title: 'Shoe Zilla',
    group: 'building',
    status: 'Shipped',
    context: 'Self Stack',
    tagline: 'E-commerce platform',
    summary:
      'A multi-vendor e-commerce store for branded shoes, with separate admin, vendor and customer panels.',
    built: [
      'Cart, checkout, coupons and order workflows with Razorpay payments',
      'Admin and vendor dashboards for products, categories, brands and banners',
      'Google sign-in (Passport), JWT sessions and Cloudinary image uploads',
      'Invoicing and automated email notifications across the order lifecycle',
    ],
    tech: ['Node.js', 'Express', 'Handlebars', 'MongoDB', 'Razorpay', 'Cloudinary'],
    image: '/images/projects/shoezilla.webp',
    preview: 'analytics',
    links: {
      github: 'https://github.com/SUBHIN-TM/Shoe-Zilla',
      video:
        'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7192468058605604864?collapsed=1',
    },
  },
];

export const projectGroups: { key: ProjectGroup; title: string; subtitle: string }[] = [
  {
    key: 'work',
    title: 'Professional work',
    subtitle: 'Production systems I build and maintain at Interval Learning. Company code is private.',
  },
  {
    key: 'building',
    title: 'Products & side projects',
    subtitle: 'Full products I’ve built on my own, with the source on GitHub.',
  },
];
