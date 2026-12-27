import Image from 'next/image';
import { asset, site } from '@/content/site';
import { divisions } from '@/content/divisions';
import { getDivisionBranding } from '@/content/division-branding';

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  const division = divisions.find((item) => item.id === site.edition);
  const branding = getDivisionBranding(site.edition);
  if (!footer && division?.id === 'construction' && branding)
    return (
      <span className="yam-brand-lockup" data-brand-edition="construction">
        <Image
          className="brand-symbol"
          src={asset(branding.logoOnDark)}
          alt="YAM Estimation logo"
          width={1125}
          height={675}
          loading="eager"
          sizes="(max-width: 360px) 170px, 200px"
        />
      </span>
    );
  if (footer && division && branding)
    return (
      <span className="division-brand-artwork" data-brand-edition={division.id}>
        <Image
          src={asset(branding.logoOnDark)}
          alt={`${division.title} logo`}
          width={branding.width}
          height={branding.height}
          loading="lazy"
          sizes="(max-width: 760px) 260px, 280px"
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
        src={asset(branding?.markOnDark || '/images/brand/rgc-mark.png')}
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
