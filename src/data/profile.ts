export const profile = {
  name: 'Subhin TM',
  firstName: 'Subhin',
  lastName: 'TM',
  title: 'Software Engineer',
  location: 'Kerala, India · Open to relocation',
  email: 'subhinakshaya@gmail.com',
  phone: '+91 7012838736',
  phoneRaw: '+917012838736',
  resumeUrl:
    'https://drive.google.com/file/d/1Tw8mAtjVulFKspwQaw0kDR7ZGkQ0Ih_b/view?usp=sharing',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'React & Next.js Developer',
    'Node.js Developer',
  ],
  bio: `Software Engineer with 3+ years of experience building and shipping production web applications across the full stack, frontend and backend. On the frontend I work with React, Next.js and TypeScript; on the backend with Node.js, Express, NestJS and SQL/NoSQL databases. I build data-rich dashboards, REST APIs and real-time features over WebSockets.`,
  bioLong: `I own features end to end, from UI and component architecture through APIs, databases and deployment on Linux servers. Recently I've also been building local AI tools, including a private RAG pipeline that runs on Ollama and ChromaDB.`,
  avatarHero: '/images/hero/new.webp',
  avatarAbout: '/images/hero/me.webp',
  socials: {
    github: 'https://github.com/SUBHIN-TM',
    linkedin: 'https://www.linkedin.com/in/subhin-tm/',
    twitter: 'https://x.com/subhintm?t=p_jfzYmU2TYT90Y9gI2flw&s=09',
    email: 'mailto:subhinakshaya@gmail.com',
  },
} as const;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;
