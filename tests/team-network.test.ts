import assert from 'node:assert/strict';
import { test } from 'node:test';
import { teamMembers, memberLocation, profileHref } from '../content/leadership.ts';
import { getNetwork, getNetworkStats, mapPoint } from '../content/network.ts';

test('all profiles have unique safe direct routes and consistent identity', () => {
  assert.equal(new Set(teamMembers.map((person) => person.id)).size, teamMembers.length);
  assert.equal(new Set(teamMembers.map((person) => person.slug)).size, teamMembers.length);
  for (const person of teamMembers) {
    assert.match(profileHref(person), /^\/leadership\/[a-z0-9-]+\/$/);
    assert.ok(person.bio && person.expertise.length && person.responsibilities.length);
    assert.ok(
      !/expected graduation|final-year|aspiring|semester|BBA student|engineering student/i.test(
        person.bio,
      ),
    );
  }
});
test('network derives membership and disciplines without counting planned markets', () => {
  const person = teamMembers[0];
  const members = [
    person,
    {
      ...person,
      id: 'example',
      slug: 'example',
      country: 'Canada',
      city: undefined,
      region: undefined,
      department: 'Example consulting',
    },
  ];
  assert.deepEqual(getNetworkStats(members), {
    countries: 2,
    members: 2,
    disciplines: 1,
    planned: 1,
  });
  const network = getNetwork(members);
  assert.equal(network.find((place) => place.country === 'Canada')?.members.length, 1);
  assert.equal(network.find((place) => place.country === 'Philippines')?.members.length, 0);
  assert.equal(network.find((place) => place.country === 'Philippines')?.planned, true);
  const joined = getNetwork([{ ...person, country: 'Philippines' }]).find(
    (place) => place.country === 'Philippines',
  );
  assert.equal(joined?.planned, undefined, 'A represented country is no longer a planned market');
});
test('locations preserve country-only records and map coordinates stay on the canvas', () => {
  const countryOnly = {
    ...teamMembers[0],
    city: undefined,
    region: undefined,
    country: 'Pakistan',
  };
  assert.equal(memberLocation(countryOnly), 'Pakistan');
  for (const location of getNetwork()) {
    const point = mapPoint(location.coordinates);
    assert.ok(point.x >= 0 && point.x <= 1000 && point.y >= 0 && point.y <= 460);
  }
});
