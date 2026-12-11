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
    'services' | 'construction' | 'healthcare' | 'approach' | 'leadership' | 'insights' | 'legal';
  sections: EditorialSection[];
};
export const pages: Record<string, PageContent> = {
  about: {
    title: 'Specialist expertise. Shared accountability.',
    description: 'The vision, values and remote-first delivery model behind Rizvi Global.',
    label: 'About Rizvi Global',
    intro:
      'We are developing a multidisciplinary consulting firm that connects U.S.-focused client relationships with international specialist capabilities.',
    sections: [
      {
        label: 'Our purpose',
        title: 'Make complex work clearer.',
        body: 'Our mission is to help organizations access specialist consulting expertise through accountable project delivery and practical technology. Construction consulting is our initial focus, with healthcare consulting in development.',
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
      'Explore construction consulting, the developing healthcare division, and enabling technology at Rizvi Global.',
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
    title: 'Connecting healthcare operations with technology.',
    description:
      'Rizvi Global’s healthcare consulting division is in development, led by Dr. Mahin Tahir.',
    label: 'Healthcare consulting · In development',
    kind: 'healthcare',
    intro:
      'Our healthcare consulting division is being developed to bring clinical insight, operational experience and technology strategy together.',
    sections: [
      {
        label: 'A division taking shape',
        title: 'Clinical perspective. Practical possibilities.',
        body: 'Led by Dr. Mahin Tahir, the division is exploring practical solutions for healthcare organizations and their workflows. Its service scope and launch plans are still being developed; no clinical or patient-facing services are available through this website.',
      },
      {
        title: 'Experience that informs the conversation.',
        body: 'Mahin’s individual professional background includes care coordination, clinical product strategy, EHR/EMR workflows and AI-enabled documentation. These experience areas inform the developing division; they are not a catalog of services currently offered by Rizvi Global.',
        link: { label: 'Meet Dr. Mahin Tahir', href: '/leadership' },
      },
      {
        title: 'Start with a planning inquiry.',
        body: 'We welcome conversations about organizational operations and healthcare technology needs. Please share business context only. Do not send health records, patient information or insurance identifiers. This website does not offer medical advice, diagnosis, treatment or appointment booking.',
        link: { label: 'Discuss healthcare solutions', href: '/contact?interest=healthcare' },
      },
    ],
  },
  'services/technology': {
    title: 'Technology that supports the expertise.',
    description:
      'Software, workflow automation and responsible AI as enabling capabilities for specialist consulting.',
    label: 'Technology & AI',
    intro:
      'Technology is a shared capability across our consulting model: a way to coordinate work, structure information and support careful review.',
    sections: [
      {
        label: 'Practical applications',
        title: 'Start with a workflow. Define what helps.',
        items: [
          {
            title: 'Software & integration',
            body: 'Define requirements and explore how software and existing systems can support the agreed project.',
          },
          {
            title: 'Workflow automation',
            body: 'Identify repeatable steps, clear handoffs and opportunities to reduce administrative friction.',
          },
          {
            title: 'Reporting & review',
            body: 'Organize information and review criteria so specialists can assess their work consistently.',
          },
          {
            title: 'AI-assisted processes',
            body: 'Evaluate appropriate internal uses with human oversight and validation. Confidential drawings and health information are not submitted to AI services through this website.',
          },
        ],
      },
      {
        title: 'Human judgment stays at the center.',
        body: 'Capabilities, data handling and any software work are scoped individually. We do not present a proprietary platform or operational client portal. The appropriate tools should follow the needs, safeguards and responsibilities of the engagement.',
      },
    ],
  },
  industries: {
    title: 'Built around the work you do.',
    description:
      'Consulting perspectives for general contractors, builders, specialty contractors and prospective healthcare organizations.',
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
        title: 'Healthcare organizations & technology teams',
        body: 'We are exploring the operational and technology needs of healthcare organizations, practice leaders and clinical product teams. Target segments and service offerings will be defined as the division develops.',
        link: { label: 'Explore healthcare consulting', href: '/services/healthcare' },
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
      'Meet Minhal Rizvi, Founder & CEO; Dr. Mahin Tahir, Director of Healthcare Management; and Maaz Khujla, Chief Operating Officer.',
    label: 'Our leadership',
    kind: 'leadership',
    intro:
      'Technology, healthcare insight and market development come together around a shared vision for accountable specialist consulting.',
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
