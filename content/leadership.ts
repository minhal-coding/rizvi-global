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
  expertise?: readonly string[];
  responsibilities?: readonly string[];
};

export const leadership: readonly TeamMember[] = [
  {
    name: 'Minhal Rizvi',
    initials: 'MR',
    photo: '/images/leadership/minhal-rizvi-rgc.webp',
    role: 'Founder & CEO',
    bio: 'Minhal Rizvi is the Founder and Chief Executive Officer of Rizvi Global. His experience spans construction estimating operations, SaaS implementation and AI-assisted workflow design. A computer science student at Northern Virginia Community College, he builds software and data tools around practical operating needs. At Rizvi Global, he connects specialist consulting with structured coordination, automation and human-reviewed delivery.',
    focus: 'Company strategy, technical project coordination and technology-enabled delivery.',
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
    bio: 'Dr. Mahin Tahir is Director of Healthcare Management at Rizvi Global. An MBBS physician and healthcare technology professional, her background spans clinical medicine, care coordination and clinical product strategy. She will lead the developing clinic management and healthcare operations division, covering virtual staff coordination, patient access, clinical documentation, billing support and care program operations. She will work with the technology team on practice systems, automation and reporting.',
    focus:
      'Clinic management, practice operations, virtual support teams and care program coordination.',
    profile: null,
  },
  {
    name: 'Maaz Khujla',
    initials: 'MK',
    photo: '/images/leadership/maaz-khujla-rgc.webp',
    role: 'Chief Operating Officer (COO)',
    bio: 'Maaz Khujla is Chief Operating Officer of Rizvi Global. He focuses on client communication, proposal and onboarding coordination, and day-to-day operations. His work connects client requirements with distributed specialist teams and supports consistent follow-through across project delivery.',
    focus: 'Operations, client relationships, onboarding and delivery coordination.',
    profile: null,
  },
  {
    name: 'Muhammad Adnan',
    initials: 'MA',
    photo: '/images/leadership/muhammad-adnan-rgc.webp',
    role: 'Director of Strategy & Management Consulting | Middle East',
    location: 'Riyadh, Saudi Arabia',
    status: 'Proposed role',
    bio: 'Muhammad Adnan brings over 19 years of professional experience, including more than 14 years in Saudi Arabia. His expertise spans corporate strategy, project and program management, organizational transformation, governance, risk management and operational excellence. With a background across telecommunications, healthcare and pharmaceutical industries, he brings international market knowledge and strategic management experience to Rizvi Global Consulting.',
    focus:
      'In his proposed role, he will oversee the management consulting division, drive strategic business initiatives and support expansion across Saudi Arabia and the broader Middle East.',
    expertise: [
      'Corporate Strategy & Business Transformation',
      'Project & Program Management (PMO)',
      'Governance, Risk & Compliance (GRC)',
      'Human Resources Strategy',
      'Business Process Optimization',
      'Organizational Development',
      'Strategic Planning & Execution',
      'Middle Eastern Market Development',
    ],
    responsibilities: [
      'Lead the Strategy and Management Consulting division.',
      'Develop international business opportunities and strategic partnerships.',
      'Oversee consulting project delivery and performance.',
      'Advise clients on organizational transformation and operational efficiency.',
      'Establish project management and governance frameworks.',
      'Support executive leadership in long-term corporate planning.',
      'Develop RGC’s market presence across Saudi Arabia and the GCC region.',
    ],
    profile: null,
  },
];

export const consultingTeam: readonly TeamMember[] = [
  {
    name: 'Muhammad Hussain',
    initials: 'MH',
    photo: '/images/leadership/muhammad-hussain-rgc.webp',
    role: 'Healthcare Consulting Associate',
    location: 'Kazakhstan',
    status: 'Proposed role',
    bio: 'Muhammad Hussain is a final-year MBBS student pursuing his medical education in Kazakhstan. He brings an academic foundation in medical sciences, healthcare systems and clinical knowledge to Rizvi Global Consulting.',
    focus:
      'His proposed role focuses on supporting healthcare consulting initiatives, medical research, healthcare operations and international healthcare market analysis.',
    responsibilities: [
      'Support healthcare consulting projects.',
      'Conduct medical research and healthcare market analysis.',
      'Assist with healthcare workflow and process improvement.',
      'Support medical documentation and research-based reporting.',
      'Assist in identifying international healthcare business opportunities.',
      'Collaborate with the Director of Healthcare Management on project delivery.',
    ],
    profile: null,
  },
  {
    name: 'Kazim Rizvi',
    initials: 'KR',
    photo: '/images/leadership/kazim-rizvi-rgc.webp',
    role: 'Finance & Business Operations Associate',
    location: 'Pakistan',
    status: 'Proposed role',
    bio: 'Kazim Rizvi is a finance-focused Business Administration professional currently pursuing his BBA at Iqra University, Pakistan. He brings experience in healthcare operations, data management, financial analysis, business analytics and patient care coordination.',
    focus:
      'His proposed role focuses on supporting financial planning, business operations, market research and data-driven decision-making across the company’s consulting divisions.',
    expertise: [
      'Financial Analysis & Reporting',
      'Business Operations',
      'Cost & Management Accounting',
      'Healthcare Operations',
      'Business Analytics',
      'Data Management',
      'Market Research',
    ],
    responsibilities: [
      'Assist with corporate budgeting and financial forecasting.',
      'Monitor project expenses, revenue and profitability.',
      'Prepare internal financial and operational reports.',
      'Support bookkeeping and financial record management.',
      'Conduct business and market research.',
      'Assist with healthcare operations and data management.',
      'Support management in strategic business decisions.',
      'Coordinate financial activities across consulting divisions.',
    ],
    profile: null,
  },
];
