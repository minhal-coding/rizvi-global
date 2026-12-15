// Public planned scope only. Internal prices and financial projections stay outside this catalog.
export type HealthcareCategory = {
  id: string;
  title: string;
  body: string;
  services: readonly string[];
  note: string;
};

export const healthcarePositioning = {
  title: 'Your Complete Physician Practice Management Partner',
  summary:
    'From provider credentialing and payer enrollment to revenue cycle management, practice operations, healthcare analytics and digital transformation.',
  audience:
    'A planned, integrated practice lifecycle for independent U.S. physician practices, particularly teams with one to five providers. A specialized division of Rizvi Global Consulting, led by Dr. Mahin Tahir.',
};

export const healthcareCategories: readonly HealthcareCategory[] = [
  {
    id: 'credentialing',
    title: 'Provider Credentialing & Practice Launch',
    body: 'Build the operational foundation for a new practice or provider, connecting credentialing, payer enrollment and billing readiness.',
    services: [
      'Individual and organizational NPI application assistance',
      'CAQH profile setup, maintenance and re-attestation',
      'Medicare PECOS enrollment',
      'State Medicaid enrollment',
      'Commercial insurance payer enrollment',
      'Provider credentialing and recredentialing',
      'Payer contracting coordination',
      'New provider onboarding',
      'New physician practice setup support',
      'Credentialing expiration and renewal tracking',
      'EFT and ERA enrollment support',
      'Billing readiness assessments',
      'Credentialing status reporting',
    ],
    note: 'Payer approval and enrollment timelines depend on the applicable payer and requirements; neither is guaranteed.',
  },
  {
    id: 'revenue-cycle',
    title: 'Medical Billing & Revenue Cycle Management',
    body: 'Coordinate the revenue cycle from eligibility checks through claims, follow-up and practice financial reporting.',
    services: [
      'Patient eligibility and benefit verification',
      'Prior authorization support',
      'Charge entry',
      'Medical coding support and review',
      'Claims preparation and submission',
      'Payment posting',
      'Denial management',
      'Accounts receivable follow-up',
      'Legacy accounts receivable recovery',
      'Medical billing audits',
      'Revenue cycle performance assessments',
      'Financial and collections reporting',
      'Dedicated medical billing resources',
      'Revenue cycle optimization',
    ],
    note: 'Reimbursement, collection improvements and financial outcomes are not guaranteed. Scope and responsibilities would be agreed with each practice.',
  },
  {
    id: 'practice-administration',
    title: 'Virtual Practice Management & Administration',
    body: 'Connect front-office tasks, documentation and virtual teams around the practice’s agreed workflows: chart preparation, inbox organization, transcription, chart updates, call routing, rescheduling and administrative follow-through, with clinical review and sign-off assigned to the practice.',
    services: [
      'Virtual medical assistants',
      'Medical scribes and documentation support',
      'Virtual reception and front desk operations',
      'Patient scheduling and appointment reminders',
      'Patient intake administration',
      'Referral tracking',
      'Administrative records management',
      'Insurance verification',
      'Administrative staff training',
      'Bookkeeping and operational reporting',
      'EHR troubleshooting and workflow support',
      'Nursing documentation and audit support',
      'Practice workflow optimization',
      'Administrative workforce coordination',
    ],
    note: 'Nursing documentation and audit support would use appropriately qualified personnel. Clinical review and sign-off remain with the responsible clinical team.',
  },
  {
    id: 'care-management',
    title: 'Care Management & Program Implementation',
    body: 'For applicable programs, planned nonclinical support includes implementation, enrollment administration, consent and documentation workflows, care plan workflow support, patient outreach administration, monitoring and escalation workflows, operational reporting and readiness assessments.',
    services: [
      'Chronic Care Management (CCM) administrative support',
      'Principal Care Management (PCM) administrative support',
      'Remote Physiologic Monitoring (RPM) administrative support',
      'Remote Therapeutic Monitoring (RTM) administrative support',
      'Advanced Primary Care Management (APCM) administrative support',
      'Transitional Care Management (TCM) administrative support',
      'Behavioral Health Integration (BHI) administrative support',
      'Principal Illness Navigation (PIN) administrative support',
      'Community Health Integration (CHI) administrative support',
      'Kidney Disease Education (KDE) administrative support',
      'Annual Wellness Visit (AWV) administrative support',
      'Chronic Pain Management (CPM) administrative support',
    ],
    note: 'Nonclinical administrative support is distinct from reimbursable clinical services. Any future clinical delivery requires appropriate qualifications, geographic eligibility, supervision, payer requirements and regulatory approval. Clinical assessment, care plan approval and treatment remain with the practice’s licensed clinical team. No clinical services are currently available through this division.',
  },
  {
    id: 'quality',
    title: 'Quality Management & Value-Based Care',
    body: 'Bring documentation, reporting and operational insight together to support practice-directed quality improvement.',
    services: [
      'Care gap identification and management support',
      'HCC documentation support',
      'Accountable Care Organization (ACO) reporting assistance',
      'Merit-based Incentive Payment System (MIPS) reporting assistance',
      'Population health dashboards',
      'Specialty-specific healthcare analytics',
      'Practice performance reporting',
      'Healthcare quality improvement consulting',
      'Audit readiness and documentation workflows',
      'Data-driven operational improvement',
    ],
    note: 'Documentation and coding support must reflect supported clinical records and applicable requirements. Quality incentive payments are not guaranteed.',
  },
  {
    id: 'healthcare-technology',
    title: 'Healthcare Technology, Digital Transformation & AI',
    body: 'Planned collaboration between RGC Healthcare Management and RGC Tech and AI connects practice requirements with software, analytics and IT expertise.',
    services: [
      'Credentialing tracking systems and renewal alerts',
      'Revenue cycle analytics dashboards',
      'Denial management worklists',
      'Referral tracking systems',
      'Practice workflow automation',
      'EHR integration support',
      'Healthcare business intelligence',
      'AI-assisted administrative workflows with human review',
      'Patient communication systems',
      'VoIP and practice communication infrastructure',
      'Custom healthcare software development',
      'Secure healthcare portals',
      'Care management software development',
      'Healthcare IT and cybersecurity coordination',
    ],
    note: 'These are planned development and coordination capabilities, not claims of existing proprietary products, integrations or payer or EHR partnerships. System access and security requirements must be established before implementation.',
  },
];

export const healthcareHighlights = healthcareCategories.map(({ title, body }) => ({
  title,
  body,
}));

export const healthcareLifecycle = [
  'Credentialing & Enrollment',
  'Revenue Cycle Management',
  'Practice Administration',
  'Care Management',
  'Quality & Value-Based Care',
  'Healthcare Technology & AI',
] as const;

export const healthcarePackages = [
  {
    title: 'Practice Launch',
    body: 'For independent physicians opening or expanding a practice: credentialing, payer enrollment, administrative setup and billing readiness.',
  },
  {
    title: 'Practice Revenue',
    body: 'For established practices planning billing and revenue cycle support: medical billing, claims management, payment posting, denial management and financial reporting.',
  },
  {
    title: 'Practice 360',
    body: 'An integrated scope combining credentialing, billing, virtual administration, compliant care management support, quality reporting and healthcare technology. Tailored through a custom proposal.',
  },
] as const;

export const healthcareAudiences = [
  'Independent physician practices',
  'Newly established medical practices',
  'Primary care and internal medicine',
  'Nephrology practices',
  'Cardiology practices',
  'Behavioral health practices',
  'Multispecialty physician groups',
] as const;

export const healthcareAvailability =
  'In development. Commercial launch requires founder authorization, applicable regulatory requirements, appropriate staffing, secure systems and contractual safeguards. All services shown are planned scopes for business discussions, not currently available clinical services.';
