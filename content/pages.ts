import {
  plannedClinicServices,
  plannedCarePrograms,
  healthcareTechnologyAreas,
} from './healthcare';
import { technologySections } from './technology';

export type EditorialSection = {
  label?: string;
  title: string;
  body?: string;
  items?: { title: string; body: string }[];
  link?: { label: string; href: string };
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
    | 'insights'
    | 'legal';
  sections: EditorialSection[];
};
export const pages: Record<string, PageContent> = {
  about: {
    kind: 'about',
    title: 'Specialist expertise. Shared accountability.',
    description: 'The vision, values and remote-first delivery model behind Rizvi Global.',
    label: 'About Rizvi Global',
    intro:
      'We are developing a multidisciplinary consulting firm that connects U.S.-focused client relationships with international specialist capabilities.',
    sections: [
      {
        label: 'Our purpose',
        title: 'Make complex work clearer.',
        body: 'Our mission is to help organizations access specialist expertise through accountable delivery. Our services connect construction consulting with software, digital growth, data and managed IT. Clinic management and healthcare operations are in development under Dr. Mahin Tahir.',
      },
      {
        title: 'Connected expertise, wherever the work happens.',
        body: 'Our remote-first model brings client coordination and international specialists together around an agreed scope. The engagement defines responsibilities, communication, deliverables and review. Delivery resources may include independent specialists; arrangements and locations are discussed where relevant to the project.',
      },
      {
        label: 'Our values',
        title: 'A considered way to work.',
        items: [
          {
            title: 'Accountability',
            body: 'Clear ownership of scope, communication and follow-through.',
          },
          {
            title: 'Integrity',
            body: 'Accurate claims and transparent assumptions, limits and responsibilities.',
          },
          { title: 'Quality', body: 'Structured review suited to the work and its intended use.' },
          {
            title: 'Continuous improvement',
            body: 'Feedback that informs the next project and the next process.',
          },
          {
            title: 'Responsible innovation',
            body: 'Technology with human oversight, validation and attention to data privacy.',
          },
        ],
      },
    ],
  },
  services: {
    title: 'Specialist knowledge. A connected perspective.',
    description:
      'Explore construction consulting, technology and IT services, and clinic management in development at Rizvi Global.',
    label: 'Our services',
    kind: 'services',
    intro:
      'Start with the expertise your project needs. Connect it through clear coordination, agreed deliverables and a practical approach to technology.',
    sections: [],
  },
  'services/construction': {
    title: 'Clarity before construction begins.',
    description:
      'Quantity takeoffs, construction cost estimation and bid preparation support for contractors and builders.',
    label: 'Construction consulting',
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
  'services/healthcare': {
    title: 'Clinic management. Connected from front desk to follow-up.',
    description:
      'Clinic management, virtual staff, billing support and care program operations in development at Rizvi Global, led by Dr. Mahin Tahir.',
    label: 'Healthcare consulting · In development',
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
        body: 'Mahin will coordinate clinical workflow requirements with Rizvi Global’s technology and IT team.',
        items: healthcareTechnologyAreas,
        link: { label: 'Explore technology & IT', href: '/services/technology' },
      },
      {
        title: 'Start with a planning inquiry.',
        body: 'Tell us about your practice, systems and operational priorities using business information only. Staffing, responsibilities, system access, data handling and reporting will be agreed for the engagement. Do not submit patient information or health records through this website; it does not provide medical advice, treatment or clinical appointment booking.',
        link: { label: 'Discuss clinic management', href: '/contact?interest=healthcare' },
      },
    ],
  },
  'services/technology': {
    title: 'Build. Connect. Grow. Keep moving.',
    description:
      'Digital marketing and SEO, software and web development, e-commerce, data and business intelligence, and managed IT services from Rizvi Global.',
    label: 'Technology & IT',
    kind: 'technology',
    intro:
      'Software, digital marketing, e-commerce, data and managed IT under one coordinated delivery model. Start with the service you need, then connect the work around it.',
    sections: technologySections,
  },
  industries: {
    title: 'Built around the work you do.',
    description:
      'Construction, digital businesses, enterprise teams and healthcare practices: specialist support around the work you do.',
    label: 'Who we serve',
    intro:
      'Different organizations face different decisions. We begin with your context and define the specialist support around it.',
    sections: [
      {
        title: 'Construction & the built environment',
        items: [
          {
            title: 'General contractors',
            body: 'Scope review, organized quantities and estimate information for bid preparation.',
          },
          {
            title: 'Builders & developers',
            body: 'Structured information to help evaluate residential and commercial project requirements.',
          },
          {
            title: 'Specialty contractors',
            body: 'Takeoffs and estimating support aligned to a confirmed trade scope and specialist availability.',
          },
        ],
        link: { label: 'Explore construction consulting', href: '/services/construction' },
      },
      {
        label: 'In development',
        title: 'Clinics, healthcare groups & care organizations',
        body: 'Planned clinic management support for physician practices, multi-location groups and healthcare organizations: virtual staff, patient access, documentation, billing coordination and care program operations under Dr. Mahin Tahir.',
        link: { label: 'Explore healthcare consulting', href: '/services/healthcare' },
      },
      {
        title: 'Digital businesses, retailers & enterprise teams',
        body: 'Web and mobile applications, digital marketing, Shopify and e-commerce, analytics, cloud infrastructure and managed IT for organizations building and running their digital operations.',
        link: { label: 'Explore technology & IT', href: '/services/technology' },
      },
    ],
  },
  approach: {
    title: 'From first conversation to a clear deliverable.',
    description:
      'Discover, scope, execute, review, deliver and improve: the Rizvi Global engagement approach.',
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
      'Meet Rizvi Global’s leadership and consulting team, including proposed roles in strategy, Middle Eastern market development, healthcare consulting, finance and operations.',
    label: 'Our leadership',
    kind: 'leadership',
    intro:
      'Technology, healthcare insight, strategy and market development come together around a shared vision for accountable specialist consulting.',
    sections: [],
  },
  insights: {
    title: 'Useful perspectives. Carefully considered.',
    description:
      'The Rizvi Global resource hub for construction, healthcare and technology perspectives.',
    label: 'Insights',
    kind: 'insights',
    intro:
      'A place for practical resources on specialist consulting, project delivery and technology.',
    sections: [],
  },
  privacy: {
    title: 'Privacy notice',
    description: 'Draft privacy notice for the Rizvi Global website.',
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
    description: 'Draft terms for using the Rizvi Global informational website.',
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
