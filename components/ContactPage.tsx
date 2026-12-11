import { Suspense } from 'react';
import { InquiryForm } from './InquiryForm';
import { TextLink } from './Sections';

export function ContactPage({ quote = false }: { quote?: boolean }) {
  return (
    <div className="container contact-layout">
      <div className="contact-copy">
        <p className="eyebrow">{quote ? 'Construction project inquiry' : 'Get in touch'}</p>
        <h1>
          {quote
            ? 'Let’s bring clarity to your project scope.'
            : 'A conversation is a good place to start.'}
        </h1>
        <p>
          {quote
            ? 'Tell us about your project, requested services and priorities. We review the scope before preparing a customized quotation.'
            : 'Tell us what you are working on and where specialist support could help.'}
        </p>
        <p>
          {quote
            ? 'No uploads are needed at this stage. Drawings and detailed materials can be shared through an agreed secure channel after initial contact.'
            : 'For construction scope and pricing, request an estimate.'}
        </p>
        <TextLink href={quote ? '/services/construction' : '/request-quote'}>
          {quote ? 'Explore construction consulting' : 'Request an estimate'}
        </TextLink>
      </div>
      <Suspense
        fallback={
          <div className="inquiry-form" role="status">
            Loading inquiry form…
          </div>
        }
      >
        <InquiryForm kind={quote ? 'quote' : 'general'} />
      </Suspense>
    </div>
  );
}
