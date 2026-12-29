import { Suspense } from 'react';
import { InquiryForm } from './InquiryForm';
import { TextLink } from './Sections';
import { site } from '@/content/site';
import { divisionNames } from '@/content/division-names';
import { yamContact } from '@/content/yam';

export function ContactPage({ quote = false }: { quote?: boolean }) {
  return (
    <div className="container contact-layout">
      <div className="contact-copy">
        <p className="eyebrow">
          {site.edition === 'construction'
            ? quote
              ? 'YAM Estimation · Estimate request'
              : 'Contact YAM Estimation'
            : quote
              ? 'Construction project inquiry'
              : 'Get in touch'}
        </p>
        <h1>
          {site.edition === 'construction'
            ? quote
              ? 'Your next bid. Starts here.'
              : 'Let’s talk about the scope.'
            : quote
              ? 'Let’s bring clarity to your project scope.'
              : 'A conversation is a good place to start.'}
        </h1>
        <p>
          {quote
            ? 'Tell us about your project, requested services and priorities. We review the scope before preparing a customized quotation.'
            : site.isParent
              ? 'Connect with the Rizvi Global Consulting team about our company, divisions or business opportunities.'
              : site.edition === 'healthcare'
                ? 'Discuss your practice’s operational priorities with our developing healthcare management division. Share business information only.'
                : site.edition === 'construction'
                  ? 'Tell YAM Estimation about your drawings, trades and bid requirements. We will review the scope and prepare a project-specific quotation.'
                  : 'Tell us what you are working on and where specialist support could help.'}
        </p>
        <p>
          {quote
            ? 'No uploads are needed at this stage. Drawings and detailed materials can be shared through an agreed secure channel after initial contact.'
            : site.edition === 'construction'
              ? 'For construction scope and pricing, request an estimate.'
              : 'Inquiry delivery will be available when our business inbox is ready.'}
        </p>
        {site.edition === 'construction' && site.email && (
          <address className="contact-channels" aria-label="YAM Estimation contact details">
            <span>Email our team</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
          </address>
        )}
        <TextLink
          href={
            quote
              ? '/services'
              : site.isParent
                ? '/divisions'
                : site.edition === 'construction'
                  ? '/request-quote'
                  : '/services'
          }
        >
          {quote
            ? `Explore ${divisionNames.construction}`
            : site.isParent
              ? 'Explore our divisions'
              : site.edition === 'construction'
                ? 'Request an estimate'
                : 'Explore services'}
        </TextLink>
      </div>
      <Suspense
        fallback={
          <div className="inquiry-form inquiry-fallback" role="status">
            {site.edition === 'construction' ? (
              <>
                <p>Enable JavaScript to use this page’s form, or contact our team below.</p>
                <p>
                  <a href={yamContact.googleForm.viewUrl}>Open the inquiry form directly</a>
                </p>
                <a href={`mailto:${yamContact.email}`}>{yamContact.email}</a>
              </>
            ) : (
              'Loading inquiry form…'
            )}
          </div>
        }
      >
        <InquiryForm kind={quote ? 'quote' : 'general'} />
      </Suspense>
    </div>
  );
}
