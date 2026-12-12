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
        const associates = group.filter((person) => /Associate|Intern/.test(person.role));
        const specialists = group.filter((person) => !associates.includes(person));
        const split = associates.length > 0;
        return (
          group.length > 0 && (
            <section className="team-department" key={name} aria-label={name}>
              <h2>{name}</h2>
              {specialists.length > 0 && (
                <div className="team-seniority-group">
                  {split && (
                    <h3 className="team-group-label">
                      {specialists.some((person) => /Director/.test(person.role))
                        ? 'Division Leadership & Consultants'
                        : 'Consultants'}
                    </h3>
                  )}
                  <div className="team-directory-grid">
                    {specialists.map((person) => (
                      <TeamCard key={person.id} person={person} headingAs={split ? 'h4' : 'h3'} />
                    ))}
                  </div>
                </div>
              )}
              {associates.length > 0 && (
                <div className="team-seniority-group team-associates">
                  <h3 className="team-group-label">
                    {associates.some((person) => /Intern/.test(person.role))
                      ? 'Associates & Interns'
                      : 'Associates'}
                  </h3>
                  <div className="team-directory-grid">
                    {associates.map((person) => (
                      <TeamCard key={person.id} person={person} headingAs="h4" />
                    ))}
                  </div>
                </div>
              )}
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
