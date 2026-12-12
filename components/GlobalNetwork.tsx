'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { getNetwork, getNetworkStats, mapPoint } from '@/content/network';
import { memberLocation, profileHref } from '@/content/leadership';
import world from '@/content/world-map.json';
import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';

const network = getNetwork(),
  stats = getNetworkStats();
export function GlobalNetwork() {
  const [selected, setSelected] = useState('United States');
  const [entered, setEntered] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  const location = network.find((place) => place.country === selected)!;
  const origin = mapPoint(network.find((place) => place.country === 'United States')!.coordinates);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={`global-network section ${entered ? 'network-entered' : ''}`}
      ref={ref}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container">
        <p className="eyebrow">Global talent network</p>
        <h2 id={`${id}-heading`}>Global Expertise. One Unified Vision.</h2>
        <p className="network-intro">
          Across borders, disciplines, and cultures, Rizvi Global Consulting brings together
          international talent to deliver integrated consulting and technology solutions.
        </p>
        <dl className="network-stats">
          {[
            [stats.countries, 'Countries represented'],
            [stats.members, 'Listed team members'],
            [stats.disciplines, 'Consulting disciplines'],
            [stats.planned, 'Planned expansion markets'],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="network-note">
          Includes proposed appointments. Locations represent our professional network, rather than
          registered offices.
        </p>
        <div className="network-layout">
          <div className="network-map" aria-label="World map of the international talent network">
            <svg viewBox="0 0 1000 460" aria-hidden="true" focusable="false">
              <path className="world-outline" d={world.outline} />
              {network
                .filter((place) => place.country !== 'United States')
                .map((place) => {
                  const point = mapPoint(place.coordinates);
                  return (
                    <path
                      key={place.country}
                      className={`network-connection ${place.planned ? 'is-planned' : ''} ${selected === place.country ? 'is-selected' : ''}`}
                      pathLength="1"
                      d={`M${origin.x},${origin.y} Q${(origin.x + point.x) / 2},${Math.min(origin.y, point.y) - 120} ${point.x},${point.y}`}
                    />
                  );
                })}
              {network.map((place) => {
                const point = mapPoint(place.coordinates);
                return (
                  <g key={place.country} className={place.planned ? 'map-dot planned' : 'map-dot'}>
                    <circle className="map-halo" cx={point.x} cy={point.y} r="12" />
                    <circle cx={point.x} cy={point.y} r="5" />
                  </g>
                );
              })}
            </svg>
            <div className="map-marker-controls">
              {network.map((place) => {
                const point = mapPoint(place.coordinates);
                return (
                  <button
                    key={place.country}
                    type="button"
                    className={`map-marker ${place.planned ? 'is-planned' : ''}`}
                    style={{ left: `${point.x / 10}%`, top: `${point.y / 4.6}%` }}
                    aria-label={`Show ${place.country}${place.planned ? ', Planned Expansion' : ''}`}
                    aria-pressed={selected === place.country}
                    aria-controls={`${id}-details`}
                    onMouseEnter={() => setSelected(place.country)}
                    onFocus={() => setSelected(place.country)}
                    onClick={() => setSelected(place.country)}
                  />
                );
              })}
            </div>
            <p className="map-caption">Select a location to explore our people and capabilities.</p>
          </div>
          <div
            className="network-country-controls"
            role="group"
            aria-label="Explore network locations"
          >
            {network.map((place) => (
              <button
                key={place.country}
                type="button"
                aria-pressed={selected === place.country}
                aria-controls={`${id}-details`}
                onClick={() => setSelected(place.country)}
              >
                {place.country}
                {place.planned && <span>Planned Expansion</span>}
              </button>
            ))}
          </div>
          <div
            className="network-location-panel"
            id={`${id}-details`}
            aria-live="polite"
            aria-atomic="true"
          >
            <h3>{location.country}</h3>
            {location.city && (
              <p className="network-city">
                {location.city}
                {location.country === 'Pakistan' && ' · Additional country-level representation'}
              </p>
            )}
            {location.planned && <p className="planned-label">Planned Expansion</p>}
            <h4>Capabilities</h4>
            <ul className="network-capabilities">
              {location.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
            {location.planned ? (
              <p className="network-note">
                Future talent network expansion. No team members are currently listed in this
                market.
              </p>
            ) : (
              <ul className="network-people">
                {location.members.map((person) => (
                  <li key={person.id}>
                    <Link href={profileHref(person)}>
                      <strong>{person.name}</strong>
                      <span>{person.role}</span>
                      <small>{memberLocation(person)}</small>
                      {person.status && <small>{person.status}</small>}
                      <span className="network-profile-link">
                        View Profile <Arrow />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
