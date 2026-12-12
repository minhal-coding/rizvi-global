import Image from 'next/image';
import { asset, site } from '@/content/site';

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <span className={`brand-lockup${footer ? ' brand-lockup--footer' : ''}`}>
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
        <span className="brand-name">{site.name.replace(/ Consulting$/, '')}</span>
        <span className="brand-descriptor">Consulting</span>
      </span>
    </span>
  );
}
