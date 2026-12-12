'use client';
import { useState } from 'react';
import { countries, departments, teamMembers } from '@/content/leadership';
import { TeamCard } from './TeamCard';

export function TeamDirectory() {
  const [department, setDepartment] = useState('');
  const [country, setCountry] = useState('');
  const people = teamMembers.filter(
    (person) =>
      (!department || person.department === department) && (!country || person.country === country),
  );
  return (
    <div className="team-directory">
      <div className="team-filters">
        <div className="team-filter-field">
          <label htmlFor="team-department">Department</label>
          <select
            id="team-department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option value="">All departments</option>
            {departments.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="team-filter-field">
          <label htmlFor="team-country">Country</label>
          <select
            id="team-country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          >
            <option value="">All countries</option>
            {countries.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <p role="status" aria-live="polite">
          {people.length} {people.length === 1 ? 'professional' : 'professionals'}
        </p>
        {(department || country) && (
          <button
            type="button"
            className="team-reset"
            onClick={() => {
              setDepartment('');
              setCountry('');
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {departments.map((name) => {
        const group = people.filter((person) => person.department === name);
        return (
          group.length > 0 && (
            <section className="team-department" key={name} aria-label={name}>
              <h2>{name}</h2>
              <div className="team-directory-grid">
                {group.map((person) => (
                  <TeamCard key={person.id} person={person} />
                ))}
              </div>
            </section>
          )
        );
      })}
      {people.length === 0 && (
        <p className="team-empty">
          No profiles match these filters. Choose another country or department.
        </p>
      )}
    </div>
  );
}
