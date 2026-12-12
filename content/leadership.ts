export type TeamMember = {
  name: string;
  initials: string;
  photo: string;
  role: string;
  bio: string;
  focus: string;
  profile: { label: string; href: string } | null;
  location?: string;
  status?: 'Proposed role';
};

export const leadership: readonly TeamMember[] = [
  {
    name: 'Minhal Rizvi',
    initials: 'MR',
    photo: '/images/leadership/minhal-rizvi-rgc.webp',
    role: 'Founder & CEO',
    bio: 'Minhal leads company strategy and technology-enabled delivery, drawing on experience in estimating operations, SaaS implementation and workflow automation.',
    focus: 'Strategy · Technology · Delivery',
    profile: {
      label: 'View Minhal’s portfolio',
      href: 'https://minhal-coding.github.io/my-portfolio/index.html#top',
    },
  },
  {
    name: 'Dr. Mahin Tahir',
    initials: 'MT',
    photo: '/images/leadership/mahin-tahir-rgc.webp',
    role: 'Director of Healthcare Management',
    bio: 'An MBBS physician with experience in clinical medicine and healthcare technology, Mahin leads the developing clinic management and healthcare operations division.',
    focus: 'Clinic management · Practice operations',
    profile: null,
  },
  {
    name: 'Maaz Khujla',
    initials: 'MK',
    photo: '/images/leadership/maaz-khujla-rgc.webp',
    role: 'Chief Operating Officer (COO)',
    bio: 'Maaz coordinates client relationships, onboarding and day-to-day operations, keeping specialist teams aligned with project requirements.',
    focus: 'Operations · Client coordination',
    profile: null,
  },
  {
    name: 'Muhammad Adnan',
    initials: 'MA',
    photo: '/images/leadership/muhammad-adnan-rgc.webp',
    role: 'Director of Strategy & Management Consulting | Middle East',
    location: 'Riyadh, Saudi Arabia',
    status: 'Proposed role',
    bio: 'Adnan brings over 19 years of experience in strategy, transformation and project delivery, including more than 14 years in Saudi Arabia.',
    focus: 'Strategy · Transformation · Middle East',
    profile: null,
  },
];

export const consultingTeam: readonly TeamMember[] = [
  {
    name: 'Muhammad Hussain',
    initials: 'MH',
    photo: '/images/leadership/muhammad-hussain-rgc-v2.webp',
    role: 'Healthcare Consulting Associate',
    location: 'Kazakhstan',
    status: 'Proposed role',
    bio: 'A final-year MBBS student in Kazakhstan, Hussain will support healthcare research, operations and market analysis.',
    focus: 'Healthcare research · Operations',
    profile: null,
  },
  {
    name: 'Kazim Rizvi',
    initials: 'KR',
    photo: '/images/leadership/kazim-rizvi-rgc.webp',
    role: 'Finance & Business Operations Associate',
    location: 'Pakistan',
    status: 'Proposed role',
    bio: 'A BBA student at Iqra University, Kazim brings experience in financial analysis, business analytics and healthcare operations.',
    focus: 'Finance · Analytics · Business operations',
    profile: null,
  },
  {
    name: 'Muhammad Irteza',
    initials: 'MI',
    photo: '/images/leadership/muhammad-irteza-rgc.webp',
    role: 'Associate Software Engineer',
    location: 'Karachi, Pakistan',
    status: 'Proposed role',
    bio: 'A Computer Information & System Engineering student at NED University (expected graduation 2029), Irteza brings YammTech internship experience. His proposed work covers software, automation and testing under technical supervision.',
    focus: 'C · C++ · Python · Software testing',
    profile: null,
  },
  {
    name: 'Dr. Aliza Hasan, BDS',
    initials: 'AH',
    photo: '/images/leadership/aliza-hasan-rgc.webp',
    role: 'Dental & Aesthetic Healthcare Consultant',
    location: 'Pakistan',
    status: 'Proposed role',
    bio: 'A BDS graduate and UK-certified facial aesthetician, Aliza brings a multidisciplinary perspective to dentistry and facial aesthetics. Her proposed focus includes dental and aesthetic practice development, patient experience and healthcare service improvement.',
    focus: 'Dental practices · Facial aesthetics · Patient experience',
    profile: null,
  },
  {
    name: 'Muhammad Kashan',
    initials: 'MK',
    photo: '/images/leadership/muhammad-kashan-rgc-v2.webp',
    role: 'Robotics & Intelligent Systems Consultant',
    location: 'Kleve, Germany',
    status: 'Proposed role',
    bio: 'Academically affiliated with Hochschule Rhein-Waal, Kashan combines robotics, machine learning, numerical simulation and control systems. His proposed consulting focus is intelligent automation, engineering innovation and technical research.',
    focus: 'Robotics · Machine learning · Modeling & controls',
    profile: null,
  },
  {
    name: 'Muhammad Shahmeer Adnan',
    initials: 'MSA',
    photo: '/images/leadership/muhammad-shahmeer-adnan-rgc.webp',
    role: 'AI & Software Development Intern',
    location: 'Riyadh, Saudi Arabia',
    status: 'Proposed role',
    bio: 'Affiliated with Done International School, Shahmeer focuses on AI and backend development, with independent AI Operations Agent project experience. His proposed internship supports research, automation and testing under supervision.',
    focus: 'Python · FastAPI · LLM integration · Automation',
    profile: null,
  },
];
