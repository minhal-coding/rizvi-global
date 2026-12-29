// Existing public YAM portfolio, reused with the owner's explicit authorization.
// Categories and titles follow yamestimation.com; no client, location or contract value is inferred.
export const yamClientBrands = [
  { name: 'Mavis Tyres', image: '/images/clients/mavis.png', width: 500, height: 500 },
  { name: 'Shake Shack', image: '/images/clients/shake-shack.png', width: 900, height: 233 },
  { name: 'Gorjana', image: '/images/clients/gorjana.png', width: 750, height: 750 },
  { name: '7 Eleven', image: '/images/clients/7-eleven.png', width: 495, height: 504 },
  { name: 'Tim Hortons', image: '/images/clients/tim-hortons.png', width: 500, height: 280 },
  { name: 'Dunkin Donuts', image: '/images/clients/dunkin.png', width: 768, height: 325 },
  { name: 'Whole Foods Market', image: '/images/clients/whole-foods.png', width: 494, height: 505 },
  { name: 'Walmart', image: '/images/clients/walmart.png', width: 820, height: 240 },
] as const;

export const yamProjects = [
  { id: 'residential', title: 'Residential House Takeoff', category: 'Residential', count: 4 },
  { id: 'commercial', title: 'Commercial Plaza', category: 'Commercial', count: 4 },
  { id: 'hospitality', title: 'Hospitality Project', category: 'Hospitality', count: 4 },
  { id: 'multi-family', title: 'Multi-Family Building', category: 'Multi-Family', count: 4 },
  { id: 'industrial', title: 'Industrial Complex', category: 'Industrial', count: 4 },
  { id: 'retail', title: 'Retail Space', category: 'Retail', count: 2 },
].map((project) => ({
  ...project,
  cover: `/images/portfolio/${project.id}-cover.webp`,
  thumbnails: Array.from(
    { length: project.count },
    (_, index) => `/images/portfolio/${project.id}-${index + 1}-thumb.webp`,
  ),
  images: Array.from(
    { length: project.count },
    (_, index) => `/images/portfolio/${project.id}-${index + 1}.png`,
  ),
}));

export const yamPortfolioCategories = [
  'All projects',
  ...new Set(yamProjects.map((project) => project.category)),
];

export const yamDeliveryHighlights = [
  {
    title: 'Turnaround that fits.',
    detail:
      'Typical 24–48-hour delivery for suitable scopes. Your schedule is confirmed with the quotation.',
  },
  {
    title: 'Clear, usable outputs.',
    detail:
      'Marked-up drawings, PDF takeoffs and editable Excel breakdowns, as agreed for your project.',
  },
  {
    title: 'Specialist trade coverage.',
    detail: 'Painting, flooring, drywall, framing, roofing and coordinated multi-trade estimates.',
  },
] as const;
