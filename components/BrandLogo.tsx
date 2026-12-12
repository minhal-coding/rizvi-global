import Image from 'next/image';
import { asset, site } from '@/content/site';
import { divisions } from '@/content/divisions';

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  const division = divisions.find((item) => item.id === site.edition);
  return (
    <span
      className={`brand-lockup${footer ? ' brand-lockup--footer' : ''}${division ? ' brand-lockup--division' : ''}`}
    >
      <Image
        className="brand-symbol"
        src={asset('/images/brand/rgc-mark.webp')}
        alt=""
        aria-hidden="true"
        width={360}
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
