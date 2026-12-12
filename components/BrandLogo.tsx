import Image from 'next/image';
import { asset, site } from '@/content/site';
import { divisions } from '@/content/divisions';
import { getDivisionBranding } from '@/content/division-branding';

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  const division = divisions.find((item) => item.id === site.edition);
  const branding = getDivisionBranding(site.edition);
  if (footer && division && branding)
    return (
      <span className="division-brand-artwork" data-brand-edition={division.id}>
        <Image
          src={asset(branding.logo)}
          alt={`${division.title} logo`}
          width={branding.width}
          height={branding.height}
          loading="lazy"
          sizes="(max-width: 760px) 280px, 300px"
        />
      </span>
    );
  return (
    <span
      className={`brand-lockup${footer ? ' brand-lockup--footer' : ''}${division ? ' brand-lockup--division' : ''}`}
      data-brand-edition={division?.id || 'parent'}
    >
      <Image
        className="brand-symbol"
        src={asset(branding?.mark || '/images/brand/rgc-mark.webp')}
        alt=""
        aria-hidden="true"
        width={branding ? 240 : 360}
        height={240}
        loading="eager"
      />
      <span className="brand-copy">
        <span className="brand-name">
          {division ? 'RGC ' : site.name.replace(/ Consulting$/, '')}
        </span>
        <span className="brand-descriptor">
          {division ? division.title.replace(/^RGC /, '') : 'Consulting'}
        </span>
      </span>
    </span>
  );
}
