import { teamMembers, type TeamMember } from './leadership.ts';
import world from './world-map.json' with { type: 'json' };

type LocationDefinition = {
  country: string;
  coordinates: readonly [number, number];
  capabilities: readonly string[];
  planned?: boolean;
  city?: string;
};
const locations: readonly LocationDefinition[] = [
  {
    country: 'United States',
    coordinates: [-98, 38],
    capabilities: [
      'Corporate leadership, business development and strategic management',
      'Client engagement and healthcare management',
      'Healthcare operations, analytics and performance reporting',
    ],
  },
  {
    country: 'Saudi Arabia',
    city: 'Riyadh',
    coordinates: [46.675, 24.714],
    capabilities: [
      'Business strategy and management consulting',
      'Technology and regional expertise',
    ],
  },
  {
    country: 'Pakistan',
    city: 'Karachi',
    coordinates: [67.01, 24.86],
    capabilities: [
      'Healthcare consulting, software engineering and financial operations',
      'Construction estimation and technical delivery',
      'Business development, client relationships and project delivery',
    ],
  },
  {
    country: 'Germany',
    coordinates: [10.45, 51.16],
    capabilities: [
      'Robotics, intelligent systems and machine learning',
      'Advanced engineering capabilities',
      'Business transformation, process optimization and enterprise systems integration',
    ],
  },
  {
    country: 'Kazakhstan',
    coordinates: [68, 48],
    capabilities: [
      'International team representation',
      'Multidisciplinary collaboration and healthcare research',
    ],
  },
  {
    country: 'Philippines',
    coordinates: [122, 13],
    capabilities: ['Planned talent network expansion'],
    planned: true,
  },
];
export type NetworkLocation = LocationDefinition & { members: readonly TeamMember[] };
export function getNetwork(members: readonly TeamMember[] = teamMembers): NetworkLocation[] {
  const represented = [...new Set(members.map((member) => member.country))];
  return [
    ...represented.map((country) => {
      const people = members.filter((member) => member.country === country);
      const cities = [...new Set(people.flatMap((person) => (person.city ? [person.city] : [])))];
      const definition = locations.find((location) => location.country === country);
      const anchor = world.anchors[country as keyof typeof world.anchors];
      if (!definition && !anchor) throw new Error(`Add map coordinates for ${country}`);
      return {
        country,
        coordinates: definition?.coordinates ?? (anchor as [number, number]),
        city: cities.length > 1 ? cities.join(' · ') : definition?.city,
        capabilities: definition?.capabilities ?? [
          ...new Set(people.map((person) => person.department)),
        ],
        members: people,
      };
    }),
    ...locations
      .filter((location) => location.planned && !represented.includes(location.country))
      .map((location) => ({ ...location, members: [] })),
  ];
}
export function getNetworkStats(members: readonly TeamMember[] = teamMembers) {
  const network = getNetwork(members);
  return {
    countries: new Set(members.map((member) => member.country)).size,
    members: members.length,
    disciplines: new Set(
      members
        .filter((member) => member.department !== 'Executive Leadership')
        .map((member) => member.department),
    ).size,
    planned: network.filter((location) => location.planned).length,
  };
}
export function mapPoint([lon, lat]: readonly number[]) {
  return { x: ((lon + 180) / 360) * 1000, y: ((84 - lat) / 144) * 460 };
}
