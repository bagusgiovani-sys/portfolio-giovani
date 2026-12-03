// ============================================================
// lib/data.ts
// Single source of truth for all portfolio content.
// To update your portfolio, just edit the values here.
// ============================================================

// ─── Hero ────────────────────────────────────────────────────

export const heroData = {
  name: 'Bagus Giovani',
  rating: {
    score: '5.0',
    label: 'Always Aiming',
    sublabel: 'for Max Quality', 
  },
  stats: {
    clients: '15+',
    clientsLabel: 'Global Clients',
  },
  badges: ['Frontend | Product Engineer', 'React Expert'],
  ticker: [
    'Product Engineer',
    'Typescript',
    'React/Next.js Full-Stack Developer',
    'UI/UX Focused',
  ],
  clientAvatars: [
    { src: '/assets/images/ClientPics/Male Avatar 01.svg' },
    { src: '/assets/images/ClientPics/Female Avatar 06.svg' },
    { src: '/assets/images/ClientPics/Male Avatar 10.svg' },
    { src: '/assets/images/ClientPics/Female Avatar 07.svg' },
  ],
}

// ─── About ───────────────────────────────────────────────────

export interface StatItem {
  value: string
  label: string
  flag: string
}

export const aboutData = {
  bio: {
    greeting: "Hi, I'm Bagus Giovani 👋",
    highlight:
      'Ship Real Products Fast in High Quality - Build pixel-perfect UIs with real design sense—NOT AI guesswork.',
    body: 'Utilizing AI tools to move fast, manually review and refine for accuracy, performance, and clean architecture. No vibe coding, just production-ready results from design to deployment.',
  },
  techIcons: [
    { name: 'TypeScript', icon: '/assets/icons/ts_logo.svg' },
    { name: 'TailwindCSS', icon: '/assets/icons/Tailwind_CSS_Logo.svg' },
    { name: 'React', icon: '/assets/icons/React_logo.svg' },
    { name: 'Next.js', icon: '/assets/icons/nextjs_logo.svg' },
    { name: 'FramerMotion', icon: '/assets/icons/framer-motion_logo.svg' },
    { name: 'HTML5', icon: '/assets/icons/html_logo.svg' },
    { name: 'TanStack Query', icon: '/assets/icons/TanStack Query.svg' },
    { name: 'Radix UI', icon: '/assets/icons/Radix.svg' },
    { name: 'Redux', icon: '/assets/icons/Redux.svg' },
  ],
  whyChooseMeBadges: {
    row1: ['Frontend Expert', 'Pixel-Perfect Design', 'Responsive Design'],
    row2: ['React Expert', '2 Years Experience', 'React Ecosystem'],
    row3: ['Clean Code', 'Performance Optimization', 'UI/UX Design'],
  },
  projectPreviews: [
    { id: 1, image: '/assets/movieapp.gif' },
    { id: 2, image: '/assets/sociality.gif' },
    { id: 3, image: '/assets/PaleoLink.gif' },
  ],
  stats: [
    { value: '5+', label: "Cross Countries Projects", flag: '🇩🇪' },
    { value: '30+', label: 'Project Delivered', flag: '🇮🇩' },
  ] satisfies StatItem[],
  hireCta: 'Hire Me',
}

// ─── Why Choose Me ───────────────────────────────────────────

export interface ComparisonItem {
  skill: string
  detail: string
  me: boolean
  others: boolean
}

export const whyMeData = {
  title: 'Why Choose Me',
  subtitle: 'Delivering excellence with innovative solutions and seamless execution.',
  comparison: [
    {
      skill: 'React Expert',
      detail: 'Deep mastery of the React ecosystem — hooks, context, performance patterns, Zustand, TanStack Query, and component architecture that scales.',
      me: true, others: false,
    },
    {
      skill: 'Perfect Pixel',
      detail: 'Translating Figma into living UI with sub-pixel precision. Every spacing, shadow, and transition matches — or exceeds — the original design.',
      me: true, others: false,
    },
    {
      skill: 'TypeScript Proficiency',
      detail: 'Writing strictly typed, self-documenting code. Generics, utility types, discriminated unions — type safety as a first-class feature.',
      me: true, others: false,
    },
    {
      skill: 'Clean, Maintainable Code',
      detail: 'Atomic design, feature-based folder structure, and SOLID principles. Code that new teammates can read in minutes, not days.',
      me: true, others: false,
    },
    {
      skill: 'Performance Optimization',
      detail: 'Lazy loading, code splitting, memoization, and bundle analysis. Real Lighthouse scores — not just theoretical knowledge.',
      me: true, others: false,
    },
    {
      skill: 'Responsive Website',
      detail: 'Mobile-first layouts that feel native on every breakpoint. Touch gestures, viewport units, fluid typography — no breakpoint left behind.',
      me: true, others: false,
    },
    {
      skill: 'UI Design Proficiency (Figma)',
      detail: 'Figma slicing near perfection. Auto-layout, component variants, design tokens — bridging design and dev with zero lost-in-translation.',
      me: true, others: false,
    },
  ] satisfies ComparisonItem[],
}

// ─── Skills ──────────────────────────────────────────────────

export interface Skill {
  name: string
  icon: string
  description: string
  level: number
}

export const skillsData = {
  title: 'My Professional Skill',
  pages: [
    [
      {
        name: 'React',
        icon: '/assets/icons/React_logo.svg',
        description: 'Building modern web applications with component-based architecture.',
        level: 90,
      },
      {
        name: 'TailwindCSS',
        icon: '/assets/icons/Tailwind_CSS_Logo.svg',
        description: 'Styling modern web interfaces with utility-first responsive CSS.',
        level: 90,
      },
      {
        name: 'TypeScript',
        icon: '/assets/icons/ts_logo.svg',
        description: 'Writing type-safe JavaScript code for better maintainability.',
        level: 75,
      },
    ],
    [
      {
        name: 'HTML5',
        icon: '/assets/icons/html_logo.svg',
        description: 'Building the structure of web pages with semantic markup for accessibility.',
        level: 95,
      },
      {
        name: 'Next.js',
        icon: '/assets/icons/nextjs_logo.svg',
        description: 'Building full-stack React apps with SSR, SSG, and file-based routing.',
        level: 85,
      },
      {
        name: 'Framer Motion',
        icon: '/assets/icons/framer-motion_logo.svg',
        description: 'Creating smooth, production-ready animations and transitions in React.',
        level: 80,
      },
    ],
    [
      {
        name: 'TanStack Query',
        icon: '/assets/icons/TanStack Query.svg',
        description: 'Powerful async state management for fetching, caching, and syncing server data.',
        level: 75,
      },
      {
        name: 'Radix UI',
        icon: '/assets/icons/Radix.svg',
        description: 'Building accessible, unstyled UI primitives with full keyboard and ARIA support.',
        level: 75,
      },
      {
        name: 'Redux',
        icon: '/assets/icons/Redux.svg',
        description: 'Managing predictable global state in large-scale React applications.',
        level: 70,
      },
    ],
  ] satisfies Skill[][],
}

// ─── Projects ────────────────────────────────────────────────

export interface Project {
  id: number
  title: string
  category: string
  year: string
  image: string
  link: string
}

export const projectsData = {
  title: 'My Latest Works',
  items: [
    {
      id: 1,
      title: 'Paleo Link',
      category: 'Landing Page',
      year: '2026',
      image: '/assets/PaleoLink.gif',
      link: 'https://paleo-link-dig-site-locator.vercel.app'
    },
    {
      id: 2,
      title: 'Sociality',
      category: 'Social Media',
      year: '2026',
      image: '/assets/sociality.gif',
      link: 'https://sociality-app-by-gio.vercel.app/',
    },
    {
      id: 3,
      title: 'Movie App',
      category: 'Web App',
      year: '2026',
      image: '/assets/movieapp.gif',
      link: 'https://movie-app-by-giovani.vercel.app//',
    },
  ] satisfies Project[],
}

// ─── Experience ──────────────────────────────────────────────

export interface Experience {
  id: number
  company: string
  about: string
  logo: string
  logoSize: { width: number; height: number }
  role: string
  period: string
  description: string
}

export const experienceData = {
  title: 'My Work Experience',
  items: [
    {
      id: 1,
      company: 'Frontend Engineer',
      about: 'Freelance',
      logo: '/assets/icons/CompanyLogo/GioF2.png',
      logoSize: { width: 160, height: 60 },
      role: 'Freelancer',
      period: '2025–now',
      description: 'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability',
    },
    {
      id: 2,
      company: 'Kodecoon Academy',
      about: 'Singapore based coding and robotics EduTech',
      logo: '/assets/icons/CompanyLogo/Kodecoon2.png',
      logoSize: { width: 180, height: 60 },
      role: 'Coding & Robotic Mentor',
      period: '2024–now',
      description: 'Mentor global students in coding and robotics, specializing in web development, Python, and Roblox Lua. Proven track record with international awards, including 1st Place at Hack@Code Singapore 2025 and multiple wins at FLL Singapore 2026.',
    },
    {
      id: 3,
      company: 'BrightCHAMPS',
      about: 'Indian based coding EduTech',
      logo: '/assets/icons/CompanyLogo/BrightCHAMPS2.png',
      logoSize: { width: 180, height: 50 },
      role: 'Coding Teacher',
      period: '2022–2023',
      description: 'Guided students in building Python-based projects, including 2D RPGs and space shooter games, while strengthening problem-solving and programming fundamentals.',
    },
    {
      id: 4,
      company: 'Kolonial Koffie',
      about: 'Retail coffee brand · Cirebon, Indonesia',
      logo: '',
      logoSize: { width: 0, height: 0 },
      role: 'Founder & Operations Lead',
      period: 'Dec 2020–Feb 2024',
      description: 'Founded and scaled a retail coffee brand, managing operations, supply chains and retail strategy. Identified everyday business friction that later informed the TCS Coffee product concept.',
    },
    {
      id: 5,
      company: 'Institut Teknologi Bandung',
      about: 'Education · Bandung, Indonesia',
      logo: '',
      logoSize: { width: 0, height: 0 },
      role: 'BSc, International Business',
      period: '2016–2021',
      description: 'Graduated from one of Indonesia’s leading universities, with international exchange programs at National Yunlin University of Science and Technology in Taiwan and Universiti Putra Malaysia.',
    },
  ] satisfies Experience[],
}

// ─── Testimonials ────────────────────────────────────────────

export interface Testimonial {
  id: number
  company: string
  logo: string
  text: string
  author: string
  role: string
  rating: number
}

export const testimonialsData = {
  title: 'Feedback',
  subtitle: 'Insights gathered from user testing, peer reviews, and mentor feedback during my bootcamp in Web Programming Hack by Ahademy Code, based on my Movie API App and Instagram Clone App',
  items: [
    {
      id: 1,
      company: 'Peer Review',
      logo: '/assets/icons/feedback/peer.svg',
      text: "The UI feels clean and consistent. Spacing, typography, and responsiveness are well executed across different screen sizes.",
      author: 'Frontend Peer',
      role: 'Frontend Developer',
      rating: 5,
    },
    {
      id: 2,
      company: 'Mentor Review',
      logo: '/assets/icons/feedback/mentor.svg',
      text: "Good understanding of modern frontend architecture. Code structure is clear, and separation between UI and data logic is well handled.",
      author: 'Coding Mentor',
      role: 'Frontend Instructor',
      rating: 4,
    },
    {
      id: 3,
      company: 'User Testing',
      logo: '/assets/icons/feedback/user.svg',
      text: "Navigation is intuitive and fast. The overall experience feels smooth, animation is also cool and feels just right.",
      author: 'Test User',
      role: 'Product User',
      rating: 5,
    },
  ] satisfies Testimonial[],
}

// ─── FAQ ─────────────────────────────────────────────────────

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faqData = {
  title: 'Have Questions?',
  items: [
    {
      id: 'faq-1',
      question: "What's your approach to front-end development?",
      answer:
        'I focus on clean, maintainable code and thoughtful user experiences. I can collaborate closely with designers or create my own visual direction, then bring it to life with responsive, polished interactions.',
    },
    {
      id: 'faq-2',
      question: 'Can you work with Figma designs or create your own?',
      answer:
        'Both! I collaborate with designers and turn Figma files into pixel-perfect, responsive interfaces. I also create my own art styles and can design the visual direction myself.',
    },
    {
      id: 'faq-3',
      question: 'What technologies do you specialize in?',
      answer:
        'My primary stack is React, TypeScript, Next.js, and Tailwind CSS. I also have backend experience with Node.js and PostgreSQL.',
    },
    {
      id: 'faq-4',
      question: 'Are you available for freelance projects?',
      answer:
        'Yes, I take on select freelance projects. Reach out via the contact form and I will get back to you within 24 hours.',
    },
    {
      id: 'faq-5',
      question: 'How long does a typical project take?',
      answer:
        'It depends on scope. A landing page typically takes 1–2 days, while a full web app can take 1–3 weeks. I provide detailed timelines after the initial brief.',
    },
  ] satisfies FaqItem[],
  cta: 'Get in touch',
}

// ─── Contact ─────────────────────────────────────────────────

export const contactData = {
  title: "I've been waiting for you.",
  subtitle: 'Fill in the form or Send us an email',
  phone: '+62 895363404163',
  email: 'bagusgiovani@gmail.com',
  location: 'Jakarta, Indonesia',
  socials: {
    github: 'https://github.com/bagusgiovani-sys/',
    instagram: 'https://www.instagram.com/bagusgiovani/',
    linkedin: 'https://www.linkedin.com/in/bagus-giovani-938627357/',
  },
}

// ─── Navbar ──────────────────────────────────────────────────

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

