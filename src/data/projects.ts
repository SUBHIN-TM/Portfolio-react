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
export type PreviewKind = 'hrms' | 'analytics' | 'form' | 'map' | 'mobile' | 'ai' | 'shop' | 'learn';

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
    tagline: 'Company portal for 300+ employees',
    summary:
      'The website the whole company works from. 300+ employees use it every day to mark attendance, see their tasks and chat with their team. It replaced the Excel sheets the company used to run on.',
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
    tagline: 'Lessons and progress for students',
    summary:
      'Apps where students follow their lessons and see how well they are doing. Students and staff get clear charts that show progress and results over time.',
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
    tagline: 'Our own Google Forms',
    summary:
      'Like Google Forms, but built for the company. Any team can create a form, collect answers and download them as Excel or PDF. The company stopped paying for outside form tools, and its data stays in-house.',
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
    tagline: 'Support through pregnancy and early parenting',
    summary:
      'A web app that supports parents through pregnancy and early parenting, with a separate admin panel for the team that runs it.',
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
    tagline: 'Live school-bus tracking',
    summary:
      'Parents see their child’s school bus moving on a live map. The driver’s phone shares the bus location, and parents get an alert when their child gets on, gets off, or misses the bus. Many schools can use it at once, each with its own private data.',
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
    id: 'preppilot',
    title: 'PrepPilot',
    group: 'building',
    status: 'In production',
    context: 'Personal product',
    tagline: 'Interview prep that sticks',
    summary:
      'An interview-prep app for me and my team. It teaches nearly 100 full stack topics in simple English, with diagrams and animations, links each idea to real projects, and brings flashcards back just before you would forget them.',
    built: [
      'Next.js 16 App Router with Server Components, Server Actions and streaming',
      'Spaced-repetition flashcards and per-person progress in PostgreSQL with Prisma',
      'Glossary engine: a custom rehype plugin explains 500+ hard words on hover or tap',
      'Name login with a team code, read-only guest mode, dark and paper themes, mobile layout',
      'Self-hosted on an Ubuntu VPS with Nginx, PM2 and Let’s Encrypt HTTPS',
    ],
    impact: '98 lessons and 1,300+ interview questions, live at preppilot.trioga.in.',
    tech: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Zod'],
    preview: 'learn',
    links: { live: 'https://preppilot.trioga.in' },
  },
  {
    id: 'parppidam',
    title: 'Parppidam',
    group: 'building',
    status: 'Completed',
    context: 'Personal product',
    tagline: 'Find a room, roommate or rental',
    summary:
      'An app for finding a place to stay. People search for rooms, roommates or rental spaces and chat directly with the owner. Owners list their places from the app, and an admin manages everything from a web dashboard.',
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
    tagline: 'Ask questions about your PDFs',
    summary:
      'Upload PDFs and ask questions about them in plain English. An AI model running on your own computer reads the documents and answers, so private files never go online.',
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
    tagline: 'Online shoe store',
    summary:
      'An online shoe store where many sellers list their products. Customers browse, add to cart and pay online, sellers manage their own products, and an admin runs the whole store.',
    built: [
      'Cart, checkout, coupons and order workflows with Razorpay payments',
      'Admin and vendor dashboards for products, categories, brands and banners',
      'Google sign-in (Passport), JWT sessions and Cloudinary image uploads',
      'Invoicing and automated email notifications across the order lifecycle',
    ],
    tech: ['Node.js', 'Express', 'Handlebars', 'MongoDB', 'Razorpay', 'Cloudinary'],
    preview: 'shop',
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
    subtitle: 'Full products I’ve built on my own, from idea to deployment.',
  },
];
