// Public, owner-supplied information only. See docs/team-directory.md.
export type TeamMember = {
  id: string;
  slug: string;
  name: string;
  role: string;
  department: string;
  country: string;
  city?: string;
  region?: string;
  photo: string;
  bio: string;
  expertise: readonly string[];
  experience: readonly { title: string; description: string }[];
  responsibilities: readonly string[];
  qualifications: readonly string[];
  software?: readonly string[];
  order: number;
  status?: 'Proposed role';
  profile?: { label: string; href: string };
};

const profiles: readonly TeamMember[] = [
  {
    id: 'minhal-rizvi',
    slug: 'minhal-rizvi',
    name: 'Minhal Rizvi',
    role: 'Founder & CEO',
    department: 'Executive Leadership',
    country: 'United States',
    city: 'Newark',
    region: 'Delaware',
    photo: '/images/leadership/minhal-rizvi-rgc.webp',
    order: 1,
    bio: 'Minhal leads the strategy and development of Rizvi Global Consulting, connecting specialist capabilities across construction, technology and healthcare management. His experience spans estimating operations, SaaS implementation, product requirements and workflow automation. His technical project work combines applied AI, software development and human review to address practical operating needs.',
    expertise: [
      'Corporate strategy',
      'Product operations',
      'SaaS implementation',
      'Workflow automation',
      'Applied AI',
      'Estimating operations',
      'Technical coordination',
    ],
    experience: [
      {
        title: 'Growth AI Agent · In development',
        description:
          'Product requirements, construction workflow design, source strategy, AI-assisted implementation and validation for a construction opportunity research system.',
      },
      {
        title: 'Data Quality Monitor',
        description:
          'A public Python project for checking CSV exports using schema rules, explainable findings and automated tests.',
      },
      {
        title: 'AI Meeting Action Extractor',
        description:
          'A public transcript analysis project that extracts decisions, actions, risks and blockers with source-linked evidence for human review.',
      },
    ],
    responsibilities: [
      'Set the company’s strategic direction and coordinate division development.',
      'Guide technology initiatives, product requirements and delivery priorities.',
      'Develop client relationships and align specialist teams around business needs.',
    ],
    qualifications: [],
    profile: {
      label: 'Explore Minhal’s project portfolio',
      href: 'https://minhal-coding.github.io/my-portfolio/index.html#top',
    },
  },
  {
    id: 'maaz-khujla',
    slug: 'maaz-khujla',
    name: 'Maaz Khujla',
    role: 'Chief Operating Officer (COO)',
    department: 'Executive Leadership',
    country: 'United States',
    region: 'Virginia',
    order: 2,
    photo: '/images/leadership/maaz-khujla-rgc.webp',
    bio: 'Maaz coordinates day-to-day operations, client relationships and onboarding at Rizvi Global Consulting. His work connects business priorities with team coordination, helping specialist contributors stay aligned with project requirements and client expectations.',
    expertise: [
      'Business operations',
      'Client coordination',
      'Onboarding',
      'Team alignment',
      'Administrative coordination',
    ],
    experience: [],
    qualifications: [],
    responsibilities: [
      'Coordinate day-to-day operations and cross-division communication.',
      'Support client onboarding and ongoing relationship management.',
      'Align team activities with project requirements and agreed priorities.',
    ],
  },
  {
    id: 'muhammad-adnan',
    slug: 'muhammad-adnan',
    name: 'Muhammad Adnan',
    role: 'Director of Strategy & Management Consulting | Middle East',
    department: 'Business & Management Consulting',
    country: 'Saudi Arabia',
    city: 'Riyadh',
    photo: '/images/leadership/muhammad-adnan-rgc.webp',
    order: 3,
    status: 'Proposed role',
    bio: 'Muhammad Adnan brings over 19 years of professional experience, including more than 14 years in Saudi Arabia, across corporate strategy, organizational transformation and project delivery. His background spans telecommunications, healthcare and pharmaceuticals. His proposed role at Rizvi Global Consulting focuses on management consulting, strategic partnerships and market development across Saudi Arabia and the wider Middle East.',
    expertise: [
      'Corporate strategy & transformation',
      'Project & program management (PMO)',
      'Governance, risk & compliance',
      'Human resources strategy',
      'Business process optimization',
      'Organizational development',
      'Strategic planning & execution',
      'Middle Eastern market development',
    ],
    experience: [
      {
        title: 'Strategy and management experience',
        description:
          'Professional experience across telecommunications, healthcare and pharmaceutical industries, with extensive Saudi Arabian market knowledge.',
      },
    ],
    responsibilities: [
      'Lead the proposed Strategy and Management Consulting division.',
      'Develop business opportunities, strategic partnerships and the company’s Saudi and GCC market presence.',
      'Oversee consulting delivery and advise on transformation and operational efficiency.',
      'Establish project management and governance frameworks and support executive planning.',
    ],
    qualifications: [],
  },
  {
    id: 'mahin-tahir',
    slug: 'mahin-tahir',
    name: 'Dr. Mahin Tahir',
    role: 'Director of Healthcare Management',
    department: 'Healthcare Consulting',
    country: 'United States',
    city: 'Newark',
    region: 'Delaware',
    order: 4,
    photo: '/images/leadership/mahin-tahir-rgc.webp',
    bio: 'Dr. Mahin Tahir brings a background in clinical medicine and healthcare technology to the development of RGC Healthcare Management. She leads the division’s work on clinic management, practice operations and coordinated healthcare support, connecting clinical insight with operational priorities and patient experience.',
    expertise: [
      'Clinic management',
      'Practice operations',
      'Healthcare technology',
      'Clinical workflows',
      'Patient experience',
      'Healthcare service development',
    ],
    experience: [],
    qualifications: ['Bachelor of Medicine, Bachelor of Surgery (MBBS)'],
    responsibilities: [
      'Guide the development of the healthcare management division.',
      'Shape clinic workflows, practice operations and healthcare support services.',
      'Coordinate healthcare contributors and service development priorities.',
    ],
  },
  {
    id: 'muhammad-hussain',
    slug: 'muhammad-hussain',
    name: 'Muhammad Hussain',
    role: 'Healthcare Consulting Associate',
    department: 'Healthcare Consulting',
    country: 'Kazakhstan',
    photo: '/images/leadership/muhammad-hussain-rgc-v2.webp',
    order: 5,
    status: 'Proposed role',
    bio: 'Muhammad Hussain contributes knowledge of medical sciences, healthcare systems and clinical workflows to research-focused healthcare consulting. His proposed role supports medical research, healthcare market analysis, documentation and process improvement, working with the healthcare management team on coordinated project delivery.',
    expertise: [
      'Healthcare research',
      'Healthcare systems',
      'Clinical workflow analysis',
      'Medical documentation',
      'Research-based reporting',
      'International healthcare market analysis',
    ],
    experience: [],
    qualifications: [],
    responsibilities: [
      'Support healthcare consulting research and market analysis.',
      'Assist with workflow improvement, documentation and research-based reporting.',
      'Identify international healthcare opportunities and collaborate with the Director of Healthcare Management.',
    ],
  },
  {
    id: 'aliza-hasan',
    slug: 'aliza-hasan',
    name: 'Dr. Aliza Hasan, BDS',
    role: 'Dental & Aesthetic Healthcare Consultant',
    department: 'Healthcare Consulting',
    country: 'Pakistan',
    photo: '/images/leadership/aliza-hasan-rgc.webp',
    order: 6,
    status: 'Proposed role',
    bio: 'Dr. Aliza Hasan holds a Bachelor of Dental Surgery and is a UK-certified facial aesthetician. She brings a multidisciplinary perspective to dentistry, facial aesthetics and healthcare service development. Her proposed consulting contribution focuses on dental and aesthetic practice development, patient experience and healthcare service improvement.',
    expertise: [
      'Dentistry & oral healthcare',
      'Facial aesthetics',
      'Dental practice consulting',
      'Healthcare service development',
      'Patient experience & quality improvement',
    ],
    experience: [],
    qualifications: ['Bachelor of Dental Surgery (BDS)', 'UK Facial Aesthetician certification'],
    responsibilities: [
      'Support dental practice development and aesthetic clinic consulting.',
      'Contribute to patient experience and healthcare service improvement.',
      'Collaborate with the healthcare consulting division on practice development initiatives.',
    ],
  },
  {
    id: 'muhammad-irteza',
    slug: 'muhammad-irteza',
    name: 'Muhammad Irteza',
    role: 'Associate Software Engineer',
    department: 'Technology & Artificial Intelligence',
    country: 'Pakistan',
    city: 'Karachi',
    photo: '/images/leadership/muhammad-irteza-rgc-v2.webp',
    order: 7,
    status: 'Proposed role',
    bio: 'Muhammad Irteza works with C, C++ and Python, with practical capabilities in software development, database-oriented management applications, debugging and testing. His software internship experience at YammTech informs his approach to development workflows and version control. His proposed role supports internal applications, automation and software quality under technical supervision.',
    expertise: [
      'C',
      'C++',
      'Python',
      'Database-oriented management applications',
      'Debugging & testing',
      'Git & GitHub',
      'Software development workflows',
    ],
    experience: [
      {
        title: 'Software internship · YammTech',
        description:
          'Software internship experience supporting his practical development and testing capabilities.',
      },
    ],
    qualifications: [],
    responsibilities: [
      'Support internal software development and business process automation.',
      'Assist with healthcare and construction software, testing and quality assurance.',
      'Contribute to future client portal development.',
      'Support deployment and DevOps tasks under technical supervision while developing cloud and system design knowledge.',
    ],
  },
  {
    id: 'muhammad-kashan',
    slug: 'muhammad-kashan',
    name: 'Muhammad Kashan',
    role: 'Robotics & Intelligent Systems Consultant',
    department: 'Technology & Artificial Intelligence',
    country: 'Germany',
    city: 'Kleve',
    photo: '/images/leadership/muhammad-kashan-rgc-v2.webp',
    order: 8,
    status: 'Proposed role',
    bio: 'Muhammad Kashan combines robotics, machine learning and computational modeling with mechanics, dynamics and advanced control systems. His technical focus spans robot kinematics, multibody dynamics, numerical simulation and robot intelligence. His proposed consulting role supports intelligent automation, engineering innovation and technical research for technology-driven projects.',
    expertise: [
      'Robotics',
      'Machine learning',
      'Statistical learning',
      'Mechanics & dynamics',
      'Modeling & numerical simulation',
      'System theory & controls',
      'Robot kinematics',
      'Multibody dynamics',
      'Robot intelligence',
    ],
    experience: [],
    qualifications: ['Academic affiliation: Hochschule Rhein-Waal'],
    responsibilities: [
      'Contribute to robotics and intelligent automation consulting.',
      'Support engineering modeling, numerical simulation and AI-driven industrial solutions.',
      'Undertake technical research, advanced control systems work and international engineering project support.',
    ],
  },
  {
    id: 'muhammad-shahmeer-adnan',
    slug: 'muhammad-shahmeer-adnan',
    name: 'Muhammad Shahmeer Adnan',
    role: 'AI & Software Development Intern',
    department: 'Technology & Artificial Intelligence',
    country: 'Saudi Arabia',
    city: 'Riyadh',
    photo: '/images/leadership/muhammad-shahmeer-adnan-rgc.webp',
    order: 9,
    status: 'Proposed role',
    bio: 'Muhammad Shahmeer Adnan focuses on applied artificial intelligence, Python backend development and intelligent workflow automation. His independent development work includes an AI Operations Agent project using LLM integration, structured data validation and database workflows. His proposed internship supports AI research, backend integration and internal automation under supervision.',
    expertise: [
      'Python',
      'AI & LLM integration',
      'FastAPI',
      'Backend development',
      'Workflow automation',
      'Prompt engineering',
      'SQLite',
      'Pydantic & data validation',
      'Git',
    ],
    experience: [
      {
        title: 'AI Operations Agent · Independent project in development',
        description:
          'A project designed to convert unstructured meeting notes into structured summaries, decisions and actionable tasks. This is ongoing independent development, rather than a completed commercial product.',
      },
    ],
    qualifications: [],
    responsibilities: [
      'Support AI research and internal software development.',
      'Develop AI-powered automation tools under supervision.',
      'Assist with backend integration, validation and testing.',
      'Research emerging AI technologies and contribute to internal technology projects.',
    ],
  },
  {
    id: 'kazim-rizvi',
    slug: 'kazim-rizvi',
    name: 'Kazim Rizvi',
    role: 'Finance & Business Operations Associate',
    department: 'Finance, Supply Chain & Business Operations',
    country: 'Pakistan',
    photo: '/images/leadership/kazim-rizvi-rgc.webp',
    order: 10,
    status: 'Proposed role',
    bio: 'Kazim Rizvi brings capabilities in financial analysis, accounting, business analytics and market research, together with experience in healthcare operations, data management and patient care coordination. His proposed role supports financial planning, operational reporting and administrative coordination across the company’s consulting divisions.',
    expertise: [
      'Financial analysis & reporting',
      'Cost & management accounting',
      'Business analytics',
      'Market research',
      'Healthcare operations',
      'Data management',
      'Administrative coordination',
    ],
    experience: [
      {
        title: 'Healthcare operations and coordination',
        description:
          'Experience in healthcare operations, data management and patient care coordination.',
      },
    ],
    qualifications: [],
    responsibilities: [
      'Assist with budgeting, financial forecasting and project expense, revenue and profitability tracking.',
      'Prepare internal reports and support bookkeeping and financial records.',
      'Conduct market research and support healthcare operations and data management.',
      'Coordinate financial activities across divisions and support management decision-making.',
    ],
  },
  {
    id: 'muhammad-raza',
    slug: 'muhammad-raza',
    name: 'Muhammad Raza',
    role: 'Senior Project Manager — Construction Estimation & Cost Management',
    department: 'Construction & Engineering Consulting',
    country: 'Pakistan',
    city: 'Karachi',
    photo: '/images/leadership/muhammad-raza-rgc.webp',
    order: 11,
    status: 'Proposed role',
    bio: 'Muhammad Raza is a civil engineering professional specializing in commercial construction estimation, quantity takeoffs, cost management and project delivery. His experience leading construction estimation teams combines construction document analysis, resource coordination, quality assurance and client communication. His proposed role at Rizvi Global Consulting focuses on estimation project management, team coordination and consistent technical delivery.',
    expertise: [
      'Construction project management',
      'Construction estimation & cost analysis',
      'Quantity & material takeoffs',
      'Commercial construction estimating',
      'CSI Division 9 — Finishes',
      'Bid preparation & scope analysis',
      'Labor & material cost analysis',
      'Engineering documentation',
      'Team leadership & coordination',
      'Quality assurance & control',
      'Client & contractor coordination',
    ],
    software: [
      'PlanSwift',
      'Bluebeam Revu',
      'On-Screen Takeoff (OST)',
      'STACK',
      'Autodesk Takeoff',
      'Trimble Accubid',
      'ProEst',
      'eTakeoff',
      'MeasureSquare',
      'Togal.AI',
      'Buildxact',
      'CostX',
      'Sage Estimating',
      'HCSS HeavyBid',
      'RFMS Measure',
    ],
    experience: [
      {
        title: 'Construction estimation team leadership',
        description:
          'Professional experience leading construction estimation teams, coordinating projects, analyzing construction documents and maintaining technical quality.',
      },
    ],
    qualifications: [
      'Bachelor of Science — Civil Engineering, Sir Syed University of Engineering & Technology (SSUET), Pakistan',
    ],
    responsibilities: [
      'Oversee construction estimation and quantity takeoff projects, estimating teams and assignments.',
      'Coordinate schedules, workloads, deliverables and client revisions.',
      'Review construction drawings and specifications and maintain estimation accuracy and quality standards.',
      'Support commercial bidding, cost management and construction workflow improvement.',
      'Oversee technical project delivery and client coordination.',
    ],
  },
];

export const teamMembers: readonly TeamMember[] = [
  ...profiles,
  {
    id: 'mishaal-fatima-naqvi',
    slug: 'mishaal-fatima-naqvi',
    name: 'S. Mishaal Fatima Naqvi',
    role: 'Finance & Supply Chain Operations Associate',
    department: 'Finance, Supply Chain & Business Operations',
    country: 'Pakistan',
    city: 'Karachi',
    photo: '/images/leadership/mishaal-fatima-naqvi-rgc.webp',
    order: 12,
    status: 'Proposed role' as const,
    bio: 'Mishaal Fatima Naqvi has a background in business administration, supply chain management, inventory control and operational planning. Her practical experience at M.K. Knits includes inventory monitoring, stock reconciliation, warehouse coordination and operational documentation. Her proposed role at Rizvi Global Consulting supports financial recordkeeping, bookkeeping, procurement coordination and internal business administration.',
    expertise: [
      'Supply chain management',
      'Inventory management',
      'Operational planning',
      'Cost & management accounting',
      'Business analytics',
      'Business statistics',
      'Stock reconciliation',
      'Microsoft Excel',
      'Project coordination',
    ],
    experience: [
      {
        title: 'Inventory and operations experience · M.K. Knits',
        description:
          'Practical experience in inventory monitoring, stock reconciliation, warehouse coordination and operational documentation.',
      },
    ],
    qualifications: [
      'Completed degree in Business Administration — Supply Chain Management, Bahria University, Pakistan',
    ],
    responsibilities: [
      'Support bookkeeping, financial recordkeeping, expense tracking and invoice management.',
      'Assist with accounts payable, receivable and contractor payment documentation.',
      'Coordinate procurement, suppliers and supply chain project support.',
      'Prepare financial and operational reports and support internal administration.',
      'Contribute to operational efficiency improvement.',
    ],
  },
].sort((a, b) => a.order - b.order) satisfies readonly TeamMember[];
const departmentOrder = [
  'Executive Leadership',
  'Business & Management Consulting',
  'Healthcare Consulting',
  'Construction & Engineering Consulting',
  'Technology & Artificial Intelligence',
  'Finance, Supply Chain & Business Operations',
];
export const departments = [...new Set(teamMembers.map((person) => person.department))].sort(
  (a, b) => {
    const first = departmentOrder.indexOf(a),
      second = departmentOrder.indexOf(b);
    return (
      (first < 0 ? departmentOrder.length : first) - (second < 0 ? departmentOrder.length : second)
    );
  },
);
export const countries = [...new Set(teamMembers.map((person) => person.country))];
export const leadership = teamMembers.filter((person) => person.order <= 4);
export function memberLocation(person: TeamMember) {
  return [person.city, person.region, person.country].filter(Boolean).join(', ');
}
export function profileHref(person: TeamMember) {
  return `/leadership/${person.slug}/`;
}
