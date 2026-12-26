'use client';

import { useState } from 'react';

const REGISTER_URL = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/register`;

type Team = {
  id: string;
  label: string;
  headline: string;
  body: string;
  bullets: string[];
  metric: { value: string; label: string };
};

const TEAMS: Team[] = [
  {
    id: 'product',
    label: 'Product',
    headline: 'Ship on schedule, without status-chasing',
    body: 'Roadmaps, specs, and sprints live in one workspace. Product managers see dependencies and ownership clearly, while engineers work from a single, current plan.',
    bullets: ['Roadmap and sprint planning', 'Spec docs linked to tasks', 'Launch checklists with owners'],
    metric: { value: '2×', label: 'faster sprint planning' },
  },
  {
    id: 'marketing',
    label: 'Marketing',
    headline: 'Campaigns that never lose a brief',
    body: 'Briefs, creative requests, calendars, and approvals flow through one pipeline. Marketing teams coordinate launches with product and sales — in the same workspace.',
    bullets: ['Campaign calendars and briefs', 'Creative review and approvals', 'Launch timelines across teams'],
    metric: { value: '30%', label: 'less time in status meetings' },
  },
  {
    id: 'hr',
    label: 'HR',
    headline: 'Onboarding and people ops, systematized',
    body: 'Hiring plans, onboarding checklists, and policy docs stay organized and permissioned. HR teams give every new hire the same great first week, every time.',
    bullets: ['Hiring pipelines and plans', 'Onboarding templates and tasks', 'Permissioned people docs'],
    metric: { value: '1 view', label: 'of every open role and hire' },
  },
];

export default function TeamTabs() {
  const [activeId, setActiveId] = useState(TEAMS[0].id);
  const active = TEAMS.find((t) => t.id === activeId) ?? TEAMS[0];

  return (
    <section className="section section-soft" id="teams" aria-label="Teams">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="kicker">By team</div>
          <h2>One workspace, every department</h2>
          <p>Different teams, different rhythms — the same shared source of truth.</p>
        </div>

        <div className="team-tabs" data-reveal>
          <div className="team-tab-list" role="tablist" aria-label="Teams">
            {TEAMS.map((team) => (
              <button
                key={team.id}
                type="button"
                role="tab"
                id={`tab-${team.id}`}
                aria-selected={team.id === active.id}
                aria-controls={`panel-${team.id}`}
                onClick={() => setActiveId(team.id)}
                className={`team-tab-btn${team.id === active.id ? ' active' : ''}`}
              >
                {team.label}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="team-panel"
          >
            <div>
              <h3>{active.headline}</h3>
              <p>{active.body}</p>
              <ul className="check-list">
                {active.bullets.map((b) => (
                  <li key={b}>
                    <span className="check">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a className="team-panel-link" href={REGISTER_URL}>
                See {active.label} in FlowOps{' '}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <div className="team-metric">
              <strong>{active.metric.value}</strong>
              <span>{active.metric.label}*</span>
            </div>
          </div>
          <p className="team-panel-note">*Placeholder metric — replace with verified customer results.</p>
        </div>
      </div>
    </section>
  );
}
