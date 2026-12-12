type IconName =
  | 'search'
  | 'cursor'
  | 'infinity'
  | 'users'
  | 'laptop'
  | 'layers'
  | 'phone'
  | 'plug'
  | 'database'
  | 'headset'
  | 'file'
  | 'calendar'
  | 'shield'
  | 'coins'
  | 'clipboard'
  | 'ruler'
  | 'cubes'
  | 'calculator'
  | 'refresh'
  | 'paint'
  | 'grid'
  | 'home'
  | 'chart'
  | 'cloud'
  | 'heart';

const paths: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  cursor: (
    <>
      <path d="m7 7 4 14 3-6 6-3Z M4 2v3M2 8h3M8 2l1 3M15 3l-2 3M3 15l3-2" />
    </>
  ),
  infinity: <path d="M12 12C8 3 3 4 3 12s5 9 9 0 9-8 9 0-5 9-9 0Z" />,
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2M16 4a3 3 0 0 1 0 6M18 14a6 6 0 0 1 4 5v2" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="3" width="16" height="14" rx="1.5" />
      <path d="M2 21h20l-2-4H4Z" />
    </>
  ),
  layers: <path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5" />,
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 5h4M11 19h2" />
    </>
  ),
  plug: <path d="m8 3 3 3M15 2l3 3M6 8l10-5 5 5-5 10-3-3-6 6-4-4 6-6Z" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0M4 17c0 4 16 4 16 0" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-3a8 8 0 0 1 16 0v3M20 17v2c0 2-4 2-6 2" />
      <rect x="2" y="11" width="4" height="7" rx="1.5" />
      <rect x="18" y="11" width="4" height="7" rx="1.5" />
      <path d="M11 21h3" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H5v20h14V7ZM14 2v5h5M8 11h8M8 15h8M8 18h5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="17" rx="2" />
      <path d="M7 2v6M17 2v6M3 10h18M7 14h1M12 14h1M17 14h1M7 18h1M12 18h1" />
    </>
  ),
  shield: <path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Zm-5 9 3 3 7-7" />,
  coins: (
    <>
      <ellipse cx="9" cy="6" rx="6" ry="3" />
      <path d="M3 6v11c0 4 12 4 12 0V6M3 11c0 4 12 4 12 0M3 15c0 4 12 4 12 0M15 7c8-2 9 4 3 5M21 10v8c0 2-2 3-5 3" />
    </>
  ),
  clipboard: (
    <>
      <path d="M8 4H4v18h16V4h-4M9 13l2 2 4-4M8 18h8" />
      <rect x="8" y="2" width="8" height="5" rx="1" />
    </>
  ),
  ruler: <path d="M3 2v20h19Zm4 8h3M7 14h7M7 18h3M14 18h3" />,
  cubes: (
    <>
      <path d="m12 2 8 4v9l-8 5-8-5V6Zm-8 4 8 4 8-4M12 10v10M4 11l8 4 8-4" />
    </>
  ),
  calculator: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M7 5h10v4H7ZM7 13h1M12 13h1M16 13h1M7 17h1M12 17h1M16 17h1" />
    </>
  ),
  refresh: (
    <>
      <path d="M3 10a9 9 0 0 1 15-5l3 3M21 2v6h-6M21 14A9 9 0 0 1 6 19l-3-3M3 22v-6h6" />
    </>
  ),
  paint: (
    <>
      <path d="M3 3h15v7H3ZM18 6h3v7H11v3M9 16h4v6H9Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
    </>
  ),
  home: (
    <>
      <path d="m2 11 10-9 10 9M5 9v13h14V9M9 22v-8h6v8" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h19M7 16v-4M12 16V7M17 16V4" />
    </>
  ),
  cloud: <path d="M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-2 6 6 0 0 1 0 12Z" />,
  heart: <path d="M12 21 3 12C-3 4 7-2 12 5c5-7 15-1 9 7ZM4 12h4l2-4 4 8 2-4h4" />,
};

function iconFor(title: string): IconName {
  const value = title.toLowerCase();
  if (/meta ads/.test(value)) return 'infinity';
  if (/google ads/.test(value)) return 'cursor';
  if (/search|seo|audit/.test(value) && !/nursing/.test(value)) return 'search';
  if (/assistant|helpdesk|reception/.test(value)) return 'headset';
  if (/scribes|clinical documentation|bid/.test(value)) return 'file';
  if (/nursing|governance/.test(value)) return 'clipboard';
  if (/scheduling|schedule|appointment/.test(value)) return 'calendar';
  if (/insurance|security/.test(value)) return 'shield';
  if (/billing|revenue/.test(value)) return 'coins';
  if (/cost|estimate/.test(value)) return 'calculator';
  if (/quantity|basic takeoff/.test(value)) return 'ruler';
  if (/material|full construction/.test(value)) return 'cubes';
  if (/standard takeoff|drywall/.test(value)) return 'layers';
  if (/paint/.test(value)) return 'paint';
  if (/floor/.test(value)) return 'grid';
  if (/roof/.test(value)) return 'home';
  if (/revision|transitions/.test(value)) return 'refresh';
  if (/social|coordination|behavioral/.test(value)) return 'users';
  if (/mobile|communications/.test(value)) return 'phone';
  if (/integration|automation/.test(value)) return 'plug';
  if (/pipelines|content management|ehr/.test(value)) return 'database';
  if (/cloud|availability/.test(value)) return 'cloud';
  if (/analytics|tracking|dashboards|value-based/.test(value)) return 'chart';
  if (/chronic|remote monitoring/.test(value)) return 'heart';
  if (/website|practice|workplace|shopify/.test(value)) return 'laptop';
  return 'layers';
}

export function ServiceIcon({ title }: { title: string }) {
  return (
    <svg
      className="service-icon"
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[iconFor(title)]}
    </svg>
  );
}
