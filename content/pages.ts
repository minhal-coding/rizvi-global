import {
  plannedClinicServices,
  plannedCarePrograms,
  healthcareTechnologyAreas,
} from './healthcare';
import { technologySections } from './technology';
import { site } from './site';
import { divisionHref } from './divisions';
import { divisionNames } from './division-names';

export type EditorialSection = {
  label?: string;
  title: string;
  body?: string;
  items?: { title: string; body: string }[];
  link?: { label: string; href: string; global?: boolean };
};
export type PageContent = {
  title: string;
  description: string;
  label: string;
  intro: string;
  kind?:
    | 'about'
    | 'services'
    | 'construction'
    | 'healthcare'
    | 'technology'
    | 'approach'
    | 'leadership'
    | 'legal';
  sections: EditorialSection[];
};
const catalog: Record<string, PageContent> = {
  construction: {
    title: 'Clarity before construction begins.',
    description:
      'Quantity takeoffs, construction cost estimation and bid preparation support for contractors and builders.',
    label: divisionNames.construction,
    kind: 'construction',
    intro:
      'Organized quantities, structured estimates and bid support help contractors and builders evaluate scope and prepare commercial decisions.',
    sections: [
      {
        label: 'Delivery',
        title: 'Information you can work with.',
        body: 'Typical deliverables include itemized takeoff sheets, quantity schedules, estimate summaries, assumptions, exclusions and revision records. Marked-up drawings, PDF files and spreadsheets are provided when agreed for the project. Scope, formats and turnaround are confirmed individually.',
      },
      {
        title: 'Client coordination. Specialist delivery.',
        body: 'Our delivery model combines U.S.-focused client coordination with experienced international estimating specialists. A designated project contact coordinates the work, questions and review. The quotation and project agreement define the deliverables and responsibilities.',
      },
    ],
  },
  healthcare: {
    title: 'Clinic management. Connected from front desk to follow-up.',
    description:
      'Clinic management, virtual staff, billing support and care program operations in development at Rizvi Global Consulting, led by Dr. Mahin Tahir.',
    label: `${divisionNames.healthcare} · In development`,
    kind: 'healthcare',
    intro:
      'Led by Dr. Mahin Tahir, our developing healthcare division brings clinic administration, virtual support and care coordination into one operational plan.',
    sections: [
      {
        label: 'Leadership & direction',
        title: 'Clinical insight. Operational leadership.',
        body: 'As Director of Healthcare Management, Dr. Mahin Tahir will lead clinic management and healthcare operations, coordinating practice workflows, virtual staff, documentation, revenue operations and care program support. The division remains in development; services will be scoped with each practice before launch.',
        link: { label: 'Meet Dr. Mahin Tahir', href: '/leadership' },
      },
      {
        label: 'Planned service areas',
        title: 'Clinic operations, coordinated.',
        body: 'Planned support spans the front office, documentation, revenue cycle and ongoing practice coordination.',
        items: plannedClinicServices,
      },
      {
        label: 'Care program operations',
        title: 'Support between visits.',
        body: 'Planned administrative and coordination support for enrollment, outreach, scheduling, task queues and program reporting. Clinical assessment, care-plan approval and treatment remain with the practice’s licensed clinical team.',
        items: plannedCarePrograms,
      },
      {
        label: 'Healthcare technology',
        title: 'Systems that support the practice.',
        body: 'Mahin will coordinate clinical workflow requirements with Rizvi Global Consulting’s technology and IT team.',
        items: healthcareTechnologyAreas,
        link: { label: `Explore ${divisionNames.technology}`, href: '/services/technology' },
      },
      {
        title: 'Start with a planning inquiry.',
        body: 'Tell us about your practice, systems and operational priorities using business information only. Staffing, responsibilities, system access, data handling and reporting will be agreed for the engagement. Do not submit patient information or health records through this website; it does not provide medical advice, treatment or clinical appointment booking.',
        link: { label: 'Discuss clinic management', href: '/contact?interest=healthcare' },
      },
    ],
  },
  technology: {
    title: 'Build. Connect. Grow. Keep moving.',
    description:
      'Digital marketing and SEO, software and web development, e-commerce, data and business intelligence, and managed IT services from Rizvi Global Consulting.',
    label: divisionNames.technology,
    kind: 'technology',
    intro:
      'Software, digital marketing, e-commerce, data and managed IT under one coordinated delivery model. Start with the service you need, then connect the work around it.',
    sections: technologySections,
  },
  approach: {
    title: 'From first conversation to a clear deliverable.',
    description:
      'Discover, scope, execute, review, deliver and improve: the Rizvi Global Consulting engagement approach.',
    label: 'Our approach',
    kind: 'approach',
    intro:
      'A clear scope and consistent communication create the foundation. Every engagement defines what is needed, who is responsible and how the work will be reviewed.',
    sections: [
      {
        title: 'Before the work begins.',
        body: 'We review the available information and clarify the deliverables, assumptions, exclusions, formats and requested deadline. A quotation and agreement establish fees, responsibilities, revision terms and the delivery schedule.',
      },
      {
        title: 'A review suited to the work.',
        body: 'For construction estimates, review includes scope coverage, quantities, units, calculations and formatting. Questions and corrections are addressed before delivery as needed. The agreed assumptions and limitations remain part of the deliverable.',
      },
      {
        title: 'Share sensitive materials through the right channel.',
        body: 'Initial inquiries should contain high-level business information only. Secure transfer arrangements for project documents are discussed after contact. The public forms do not accept files or patient information.',
      },
    ],
  },
  leadership: {
    title: 'Different disciplines. Shared direction.',
    description:
      'Meet Rizvi Global Consulting’s leadership and consulting team, including proposed roles in strategy, Middle Eastern market development, healthcare consulting, finance and operations.',
    label: 'Our leadership',
    kind: 'leadership',
    intro:
      'Technology, healthcare insight, strategy and market development come together around a shared vision for accountable specialist consulting.',
    sections: [],
  },
  privacy: {
    title: 'Privacy notice',
    description: 'Draft privacy notice for the Rizvi Global Consulting website.',
    label: 'Draft · For review',
    kind: 'legal',
    intro:
      'This draft describes the intended handling of business inquiries. It must be reviewed and finalized before public launch or live inquiry collection.',
    sections: [
      {
        title: 'Information in an inquiry',
        body: 'When inquiry delivery is enabled, the forms ask for your name, work email, organization and project information. A phone number is optional. We use the information to review and respond to the inquiry; contact consent does not enroll you in marketing.',
      },
      {
        title: 'Delivery & technical information',
        body: 'Enabled inquiries are transmitted to an authorized business inbox through an email provider. Hosting and email providers may process information for delivery and security. Abuse protection uses a short-lived hashed network identifier. No analytics or advertising trackers are included in this site.',
      },
      {
        title: 'Sensitive information',
        body: 'Do not submit confidential drawings, health records, patient data, insurance identifiers, credentials or payment information. Files cannot be uploaded through these forms.',
      },
      {
        title: 'Availability, retention & requests',
        body: 'Inquiry delivery is currently unavailable. Before enabling collection, the business must establish a verified privacy contact, retention period, provider arrangements and a process for access, correction or deletion requests. This draft will be updated with those details before launch.',
      },
    ],
  },
  terms: {
    title: 'Website terms',
    description: 'Draft terms for using the Rizvi Global Consulting informational website.',
    label: 'Draft · For review',
    kind: 'legal',
    intro:
      'These draft terms are for review before public launch. Project work is subject to a separate written agreement.',
    sections: [
      {
        title: 'Informational use',
        body: 'This website introduces a developing consulting business. Its content is general information and does not constitute a quotation, an offer to enter a project agreement, professional engineering advice or medical advice.',
      },
      {
        title: 'Scope & estimates',
        body: 'Services, pricing, schedules, responsibilities and revision terms are defined in a written project agreement. Construction estimates depend on available information and stated assumptions; they do not guarantee actual construction cost.',
      },
      {
        title: 'Healthcare division',
        body: 'Healthcare consulting is in development. No patient care, medical advice, diagnosis, treatment, clinical appointments or billing services are offered through this website.',
      },
      {
        title: 'Submitting inquiries',
        body: 'An inquiry does not establish a client relationship. Submit business context only, and do not include confidential project documents or sensitive personal information. These terms and the privacy notice must be finalized before live inquiry collection begins.',
      },
    ],
  },
};

const parentPages: Record<string, PageContent> = {
  about: {
    kind: 'about',
    label: 'About Rizvi Global Consulting',
    title: 'One company. Connected expertise.',
    description:
      'Rizvi Global Consulting is the parent company for construction consulting, technology and IT, and a developing healthcare management division.',
    intro:
      'Rizvi Global Consulting brings construction, technology and healthcare management together under one shared vision.',
    sections: [
      {
        title: 'The parent company',
        body: 'We set the direction, connect our people and develop our consulting divisions. Each division has its own specialist focus and website.',
      },
      {
        title: 'Our ambition',
        body: 'Build a trusted consulting group that helps organizations make clearer decisions, strengthen operations and grow with purpose.',
        link: { label: 'Our purpose & goals', href: '/purpose' },
      },
    ],
  },
  divisions: {
    kind: 'services',
    label: 'Our divisions',
    title: 'Three disciplines. Room to grow.',
    description:
      'Explore the construction consulting, technology and IT, and healthcare management divisions of Rizvi Global Consulting.',
    intro:
      'Each division has a dedicated website for its services and specialist work. These are the first previews of our future division subdomains.',
    sections: [],
  },
  purpose: {
    label: 'Purpose & goals',
    title: 'Expertise with a shared purpose.',
    description:
      'The purpose, values and goals guiding Rizvi Global Consulting and its specialist divisions.',
    intro: 'Our goal is to connect specialist knowledge with meaningful business progress.',
    sections: [
      {
        title: 'Our purpose',
        body: 'Help organizations move forward with clarity, capable people and responsible use of technology.',
      },
      {
        title: 'What we are building',
        items: [
          {
            title: 'Strong specialist divisions',
            body: 'Develop focused capabilities in construction, technology and healthcare management.',
          },
          {
            title: 'Lasting relationships',
            body: 'Earn trust through integrity, clear communication and accountability.',
          },
          {
            title: 'A wider perspective',
            body: 'Connect international experience with the needs of the markets we serve.',
          },
        ],
      },
    ],
  },
  leadership: {
    ...catalog.leadership,
    label: 'Our team',
    intro: 'Meet the people shaping Rizvi Global Consulting and its specialist divisions.',
  },
  privacy: catalog.privacy,
  terms: catalog.terms,
};

const divisionServices = catalog[site.edition];
const divisionApproach: PageContent =
  site.edition === 'construction'
    ? catalog.approach
    : {
        label: site.edition === 'healthcare' ? 'Development roadmap' : 'Our approach',
        title:
          site.edition === 'healthcare'
            ? 'A considered path to launch.'
            : 'From a clear brief to a working solution.',
        description:
          site.edition === 'healthcare'
            ? 'The planned development of clinic management and healthcare operations support.'
            : 'How our technology division scopes, builds, reviews and supports digital work.',
        intro:
          site.edition === 'healthcare'
            ? 'Healthcare management is in development. Business planning conversations help define the needs of future engagements.'
            : 'Every engagement starts with the business need, then defines the scope, responsibilities and measures of success.',
        sections:
          site.edition === 'healthcare'
            ? [
                {
                  title: 'Understand the practice',
                  body: 'Identify operational priorities, workflow gaps and the support a practice needs, using business information only.',
                },
                {
                  title: 'Establish readiness',
                  body: 'Define staffing, clinical supervision where applicable, system access, data protection and contractual responsibilities before any service begins.',
                },
                {
                  title: 'Agree the engagement',
                  body: 'Confirm the scope, reporting and launch arrangements with the practice. No patient information should be submitted through this website.',
                },
              ]
            : [
                {
                  title: 'Define & scope',
                  body: 'Agree the requirements, deliverables, timeline, access needs and acceptance criteria.',
                },
                {
                  title: 'Build & review',
                  body: 'Develop the solution in reviewable stages, with testing and feedback suited to the project.',
                },
                {
                  title: 'Launch & support',
                  body: 'Plan the handover, documentation and any ongoing support responsibilities in the project agreement.',
                },
              ],
      };

export const pages: Record<string, PageContent> = site.isParent
  ? parentPages
  : {
      services: {
        ...divisionServices,
        sections: divisionServices.sections.map((section) =>
          section.link?.href === '/leadership'
            ? {
                ...section,
                link: {
                  ...section.link,
                  href: `${site.parentHref.replace(/\/$/, '')}/leadership/`,
                  global: true,
                },
              }
            : section.link?.href === '/services/technology'
              ? {
                  ...section,
                  link: { ...section.link, href: divisionHref('technology'), global: true },
                }
              : section,
        ),
      },
      approach: divisionApproach,
      privacy: catalog.privacy,
      terms: catalog.terms,
    };

export const contactRoutes = [
  'contact',
  ...(site.edition === 'construction' ? ['request-quote'] : []),
];
