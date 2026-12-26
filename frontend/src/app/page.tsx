import LeadForm from '@/components/LeadForm';
import TeamTabs from '@/components/TeamTabs';
import Hero3D from '@/components/three/Hero3D';
import MagneticLink from '@/components/MagneticLink';
import ScrollAnimations from '@/components/ScrollAnimations';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001';
const REGISTER_URL = `${APP_URL}/register`;
const LOGIN_URL = `${APP_URL}/login`;

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  inbox: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  scan: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  doc: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  chart: 'M3 3v18h18M8 17V9M13 17V5M18 17v-7',
  shield: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  link: 'M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5m8.156-2.5l1.5-1.5a4 4 0 015.656 5.656l-3 3a4 4 0 01-5.656 0',
  chat: 'M8 10h.01M12 10h.01M16 10h.01M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z',
  check: 'M20 6L9 17l-5-5',
  bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
  lock: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  server: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7c0-2.21-3.582-4-8-4S4 4.79 4 7zm0 5c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4',
  history: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z',
  upload: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 9l5-5 5 5m-5-5v12',
  globe: 'M3 12a9 9 0 1018 0 9 9 0 00-18 0zm0 0h18M12 3a15.3 15.3 0 010 18M12 3a15.3 15.3 0 000 18',
};

const FEATURES = [
  {
    icon: ICONS.scan,
    title: 'Projects & tasks',
    body: 'Plan initiatives, assign owners, and track every deliverable with statuses, priorities, due dates, and dependencies — no more lost follow-ups.',
  },
  {
    icon: ICONS.doc,
    title: 'Docs & knowledge',
    body: 'Specs, SOPs, policies, and decisions live next to the work they belong to, searchable by the whole company instead of buried in drives and threads.',
  },
  {
    icon: ICONS.sparkle,
    title: 'Goals & OKRs',
    body: 'Connect company goals to the projects and tasks that move them. Everyone sees how today’s work ladders up to this quarter’s targets.',
  },
  {
    icon: ICONS.chat,
    title: 'Chat & communication',
    body: 'Updates, handoffs, and decisions happen in context — attached to the project or task, not scattered across inboxes and side conversations.',
  },
  {
    icon: ICONS.chart,
    title: 'Dashboards & reporting',
    body: 'Live workload, timelines, capacity, and progress in one view. Spot overloaded teams and slipping milestones before they become missed launches.',
  },
  {
    icon: ICONS.bolt,
    title: 'Automations & integrations',
    body: 'Route approvals, trigger handoffs, send reminders, and connect the tools you already use — routine operations run themselves.',
  },
];

const PAINS = [
  {
    icon: ICONS.link,
    title: 'Work lives everywhere',
    body: 'Tasks in one app, docs in another, decisions buried in chat threads. Nobody has the full picture — and follow-ups fall through the cracks.',
  },
  {
    icon: ICONS.chat,
    title: 'Updates are a meeting tax',
    body: "Status is trapped in people's heads, so teams burn hours in meetings and message threads just to find out what happened yesterday.",
  },
  {
    icon: ICONS.scan,
    title: 'Nothing is findable',
    body: 'When the plan, the file, and the approval live in three places, finding the latest version becomes a project of its own.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'We replaced four tools with FlowOps. For the first time, I can see every project, owner, and deadline in one view — our weekly status meeting just disappeared.',
    name: 'Jane Cooper',
    role: 'Chief Operating Officer, Example Corp',
    initials: 'JC',
  },
  {
    quote:
      "Onboarding used to live in a spreadsheet and someone's inbox. Now every new hire gets the same structured first week, and managers always know what's done.",
    name: 'Marcus Lee',
    role: 'Head of People, Sample Industries',
    initials: 'ML',
  },
  {
    quote:
      'Product, marketing, and support finally plan launches together. Blockers show up in the dashboard weeks before they would have blown up the roadmap.',
    name: 'Priya Sharma',
    role: 'VP Product, Placeholder Labs',
    initials: 'PS',
  },
];

const FLOW_STATS = [
  { value: '10,000+', label: 'teams operating in FlowOps*' },
  { value: '6 hrs', label: 'saved per employee weekly*' },
  { value: '99.99%', label: 'uptime SLA on Business plans*' },
  { value: '4.8/5', label: 'average customer rating*' },
];

const STEPS = [
  {
    title: 'Structure your work',
    body: 'Create a workspace for your company, then teams and projects inside it. Give every task an owner, a status, and a deadline.',
  },
  {
    title: 'Bring people & context together',
    body: 'Invite your team and attach docs, files, and conversations to the work itself, so nothing lives in someone’s inbox or memory.',
  },
  {
    title: 'Run, measure & improve',
    body: 'Dashboards show what’s on track and what’s stuck. Automations keep handoffs moving while you reprioritize with full visibility.',
  },
];

const OPS_ITEMS = [
  { title: 'Task blocked 6 days', detail: 'Legal review is waiting on the vendor contract', sev: 'High', cls: 'sev-high' },
  { title: 'Capacity risk', detail: 'Design team is at 110% this sprint', sev: 'High', cls: 'sev-high' },
  { title: 'Milestone moved', detail: 'Launch date shifted to Sep 22 — dependencies updated', sev: 'Medium', cls: 'sev-med' },
  { title: 'Goal updated', detail: 'Q3 revenue-ops goal reached 76% with two weeks left', sev: 'On track', cls: 'sev-ok' },
];

const SECURITY = [
  { icon: ICONS.lock, title: 'Roles & permissions', body: 'Granular access per workspace and team. People see the work they need — and nothing they shouldn’t.' },
  { icon: ICONS.server, title: 'Workspace isolation', body: 'Teams, projects, and documents are separated per workspace with authenticated access throughout.' },
  { icon: ICONS.shield, title: 'Protected accounts', body: 'Strong password hashing and secure sessions keep every account locked down by default.' },
  { icon: ICONS.history, title: 'Full activity trail', body: 'Every status change, approval, assignment, and edit is recorded in an activity log you can review.' },
];

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    cadence: 'forever',
    desc: 'For individuals and small teams getting organized in one place.',
    cta: 'Start free',
    href: REGISTER_URL,
    featured: false,
    features: ['1 workspace', 'Unlimited personal tasks', 'List & Board views', 'Core integrations', 'Community support'],
  },
  {
    name: 'Team',
    price: '$49',
    cadence: 'per month',
    desc: 'For companies that run their daily operations in FlowOps.',
    cta: 'Start free trial',
    href: REGISTER_URL,
    featured: true,
    features: ['Unlimited workspaces & projects', 'Docs, goals & chat', 'Dashboards & automations', 'Guest access for partners', 'Priority support'],
  },
  {
    name: 'Business',
    price: 'Custom',
    cadence: 'annual billing',
    desc: 'For organizations that need control, security, and scale.',
    cta: 'Talk to sales',
    href: '#request-demo',
    featured: false,
    features: ['SSO / SAML sign-on', 'Granular roles & permissions', 'Audit log & exports', 'Dedicated onboarding', 'Support SLA'],
  },
];

const FAQS = [
  {
    q: 'What can I run in FlowOps?',
    a: 'Projects, tasks, docs, goals, chat, dashboards, and automations for any team — product, marketing, sales, HR, IT, operations, or leadership. If your company coordinates work, it can run in FlowOps.',
  },
  {
    q: 'How is this different from scattered tools and chat apps?',
    a: 'In FlowOps the work, the documents, and the conversation about them live together. A decision made in chat stays attached to the task it belongs to, so nobody has to reconstruct context from five different apps.',
  },
  {
    q: 'Can I migrate from spreadsheets or another tool?',
    a: 'Yes. Import your existing projects and task lists, then structure them into workspaces, teams, and statuses. Our team can help you plan the migration during onboarding.',
  },
  {
    q: 'Who is FlowOps for?',
    a: 'From two-person startups to multi-department companies. Start free with one workspace, and add teams, permissions, and automations as you grow.',
  },
  {
    q: 'How do security and permissions work?',
    a: 'Access is controlled per workspace and team with role-based permissions, and every change is recorded in an activity log. Business plans add SSO/SAML and advanced controls.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes — the Free plan is free forever, with no credit card required, so you can run real projects in FlowOps before paying anything.',
  },
];

export default function LandingPage() {
  return (
    <>
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#top" aria-label="FlowOps home">
            <span className="brand-mark">F</span>
            FlowOps
            <small>Workspace</small>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#teams">Teams</a>
            <a href="#security">Security</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-ghost" href={LOGIN_URL}>
              Log in
            </a>
            <a className="btn btn-primary" href={REGISTER_URL}>
              Get started
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <Hero3D />
          <div className="container">
            <div>
              <div className="eyebrow" data-hero>
                <span className="eyebrow-dot" />
                Company operations, in one workspace
              </div>
              <h1 data-hero>
                Every task. Every team. <span className="grad">One operating system.</span>
              </h1>
              <p className="hero-sub" data-hero>
                FlowOps brings projects, tasks, docs, goals, chat, and dashboards into a single workspace — so your whole
                company moves in sync instead of chasing updates across tools.
              </p>
              <div className="hero-ctas" data-hero>
                <MagneticLink className="btn btn-primary btn-lg" href={REGISTER_URL}>
                  Get started — it&apos;s free
                  <Icon d={ICONS.arrow} size={17} />
                </MagneticLink>
                <a className="btn btn-ghost btn-lg" href="#request-demo">
                  Book a demo
                </a>
              </div>
              <ul className="hero-points" data-hero>
                <li>
                  <Icon d={ICONS.check} size={15} /> Free forever plan
                </li>
                <li>
                  <Icon d={ICONS.check} size={15} /> No credit card required
                </li>
                <li>
                  <Icon d={ICONS.check} size={15} /> Set up in minutes
                </li>
              </ul>
            </div>

            <div className="preview-shell" aria-hidden="true" data-hero>
              <div className="preview-glow" />
              <div className="float-chip chip-a">
                <span className="chip-icon">
                  <Icon d={ICONS.shield} size={15} />
                </span>
                <span>
                  Blocker cleared
                  <small>Legal review · vendor contract signed</small>
                </span>
              </div>
              <div className="float-chip chip-b">
                <span className="chip-icon">
                  <Icon d={ICONS.check} size={15} />
                </span>
                <span>
                  Goal on track
                  <small>Q3 launch · 76% complete</small>
                </span>
              </div>
              <div className="preview-card">
                <div className="preview-top">
                  <div className="preview-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="preview-title">Operations overview · This week</div>
                  <div className="preview-pill">Live</div>
                </div>
                <div className="preview-stats">
                  <div className="stat">
                    <div className="stat-label">Active projects</div>
                    <div className="stat-value">24</div>
                    <div className="stat-delta">+3 this week</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Tasks due today</div>
                    <div className="stat-value">18</div>
                    <div className="stat-delta warn">5 overdue</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Team capacity</div>
                    <div className="stat-value">82%</div>
                    <div className="stat-delta">+6 pts vs last week</div>
                  </div>
                </div>
                <div className="preview-list">
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Website relaunch</div>
                      <div className="invoice-meta">OPS-118 · Marketing · Due Fri</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">12 of 16 tasks</div>
                      <span className="tag tag-green">On track</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Vendor onboarding</div>
                      <div className="invoice-meta">OPS-204 · Procurement · Waiting on legal</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">Blocked 6d</div>
                      <span className="tag tag-red">Blocked</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Hiring plan Q3</div>
                      <div className="invoice-meta">People · No owner assigned</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">Unassigned</div>
                      <span className="tag tag-amber">Needs owner</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Product release 2.4</div>
                      <div className="invoice-meta">Engineering · Milestone Sep 22</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">In sprint</div>
                      <span className="tag tag-indigo">In progress</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="trust-bar" aria-label="Highlights">
          <div className="container" data-reveal>
            <div className="trust-item">
              <Icon d={ICONS.inbox} />
              One workspace for work
            </div>
            <div className="trust-item">
              <Icon d={ICONS.bolt} />
              Automations built in
            </div>
            <div className="trust-item">
              <Icon d={ICONS.shield} />
              Roles &amp; permissions
            </div>
            <div className="trust-item">
              <Icon d={ICONS.globe} />
              Every team, everywhere
            </div>
          </div>
        </section>

        {/* Problem (ported from flowops-landing) */}
        <section className="section" id="problem" aria-label="The problem">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">The problem</div>
              <h2>Scattered tools. Stalled projects.</h2>
              <p>Most companies don&apos;t have a people problem — they have a coordination problem. Work sprawls across tools, context gets lost, and priorities quietly drift out of sync.</p>
            </div>
            <div className="features-grid">
              {PAINS.map((pain, i) => (
                <article className="feature-card" key={pain.title} data-reveal data-delay={(i * 0.08).toFixed(2)}>
                  <div className="feature-icon">
                    <Icon d={pain.icon} />
                  </div>
                  <h3>{pain.title}</h3>
                  <p>{pain.body}</p>
                </article>
              ))}
            </div>
            <p className="problem-note" data-reveal>
              FlowOps replaces the sprawl with one connected workspace — where every project, doc, and decision stays in context.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="section" id="features">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">Everything work needs</div>
              <h2>Replace fragmented tools with one operating workspace</h2>
              <p>Projects, docs, goals, chat, and dashboards — connected, instead of copied between apps.</p>
            </div>
            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <article className="feature-card" key={f.title} data-reveal data-delay={(i * 0.08).toFixed(2)}>
                  <div className="feature-icon">
                    <Icon d={f.icon} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Teams (ported from flowops-landing TeamTabs) */}
        <TeamTabs />

        {/* How it works */}
        <section className="section section-soft" id="how-it-works">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">How it works</div>
              <h2>Up and running in three steps</h2>
              <p>No lengthy implementation. Structure your work once, and let FlowOps keep it moving.</p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <article className="step-card" key={s.title} data-reveal data-delay={(i * 0.1).toFixed(2)}>
                  <div className="step-num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Split: operations command center */}
        <section className="section" id="audit">
          <div className="container split" data-reveal>
            <div>
              <div className="kicker">Operations command center</div>
              <h2>See every operation, in real time</h2>
              <p className="lead">
                FlowOps keeps every project, owner, deadline, and dependency visible in one place — so problems surface while
                they are still small, not at the deadline.
              </p>
              <ul className="check-list">
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Workload visibility</strong> — see who is overloaded, what is blocked, and what has gone stale.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Milestone tracking</strong> — deadlines and dependencies flagged early, with owners attached.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Approvals &amp; handoffs</strong> — requests move through people with a recorded trail, no chasing required.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Progress reporting</strong> — live dashboards give leadership a weekly pulse without status meetings.
                  </span>
                </li>
              </ul>
            </div>

            <div className="audit-panel" data-reveal data-delay="0.12">
              <div className="audit-panel-head">
                <span>Operations pulse</span>
                <span className="tag tag-indigo">Live across teams</span>
              </div>
              <div className="audit-panel-body">
                {OPS_ITEMS.map((item) => (
                  <div className="audit-item" key={item.title}>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                    <span className={`sev ${item.cls}`}>{item.sev}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Impact stats (ported from flowops-landing Stats) */}
        <section className="section section-soft" style={{ paddingTop: 64, paddingBottom: 64 }} aria-label="FlowOps in numbers">
          <div className="container">
            <div className="section-head" data-reveal style={{ marginBottom: 28 }}>
              <span className="placeholder-badge">Placeholder stats</span>
            </div>
            <div className="ops-stats">
              {FLOW_STATS.map((s, i) => (
                <div className="ops-stat" key={s.label} data-reveal data-delay={(i * 0.08).toFixed(2)}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="stats-note" data-reveal>*Placeholder figures for layout purposes — replace with audited metrics before publishing.</p>
          </div>
        </section>

        {/* Security */}
        <section className="section section-dark" id="security">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">Security &amp; trust</div>
              <h2>Enterprise-grade control, without enterprise complexity</h2>
              <p>Granular permissions, isolated workspaces, and a complete activity trail.</p>
            </div>
            <div className="security-grid">
              {SECURITY.map((s, i) => (
                <article className="security-card" key={s.title} data-reveal data-delay={(i * 0.08).toFixed(2)}>
                  <div className="feature-icon">
                    <Icon d={s.icon} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section section-soft" id="pricing">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">Pricing</div>
              <h2>Simple pricing that grows with your company</h2>
              <p>Start free on real projects. Upgrade when your teams need more power and control.</p>
            </div>
            <div className="pricing-grid">
              {PLANS.map((plan, i) => (
                <article className={`price-card${plan.featured ? ' featured' : ''}`} key={plan.name} data-reveal data-delay={(i * 0.1).toFixed(2)}>
                  {plan.featured && <div className="price-badge">Most popular</div>}
                  <h3>{plan.name}</h3>
                  <p className="price-desc">{plan.desc}</p>
                  <div className="price">
                    <strong>{plan.price}</strong>
                    <span>{plan.cadence}</span>
                  </div>
                  <ul className="price-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Icon d={ICONS.check} size={15} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`} href={plan.href}>
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials (ported from flowops-landing) */}
        <section className="section" id="testimonials" aria-label="Testimonials">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="placeholder-badge">Placeholder content</span>
              <h2>Teams run differently with FlowOps</h2>
              <p>The quotes below are placeholders showing layout and tone — swap in real customer stories and names before launch.</p>
            </div>
            <div className="features-grid testimonial-grid">
              {TESTIMONIALS.map((t, i) => (
                <figure className="feature-card testimonial-card" key={t.name} data-reveal data-delay={(i * 0.08).toFixed(2)}>
                  <span className="t-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="t-author">
                    <span className="t-avatar" aria-hidden="true">{t.initials}</span>
                    <span>
                      <strong>{t.name}</strong>
                      <small>{t.role}</small>
                    </span>
                  </figcaption>
                  <span className="t-tag">Placeholder</span>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="kicker">FAQ</div>
              <h2>Questions, answered</h2>
              <p>Everything you need to know before moving your company onto FlowOps.</p>
            </div>
            <div className="faq">
              {FAQS.map((f, i) => (
                <details key={f.q} data-reveal data-delay={(i * 0.05).toFixed(2)}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section section-soft" id="contact">
          <div className="container contact-wrap" data-reveal>
            <div className="contact-info">
              <div className="kicker">Talk to us</div>
              <h2>See FlowOps running your operations</h2>
              <p>
                We&apos;ll help you structure your first workspace, migrate your existing projects, and see exactly how your
                teams will work in FlowOps day to day.
              </p>
              <ul className="contact-points">
                <li>
                  <Icon d={ICONS.sparkle} size={17} />
                  30-minute walkthrough tailored to your company&apos;s workflow
                </li>
                <li>
                  <Icon d={ICONS.upload} size={17} />
                  Guidance on migrating from spreadsheets and other tools
                </li>
                <li>
                  <Icon d={ICONS.inbox} size={17} />
                  Best practices for teams, permissions, and automations
                </li>
              </ul>
              <a className="btn btn-outline" href={REGISTER_URL}>
                Or create a free workspace now
                <Icon d={ICONS.arrow} size={16} />
              </a>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* CTA band */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="cta-band" data-reveal>
              <div>
                <h2>Run the whole company from one workspace</h2>
                <p>Free forever plan. No credit card required. Set up in minutes.</p>
              </div>
              <div className="cta-actions">
                <MagneticLink className="btn btn-white btn-lg" href={REGISTER_URL}>
                  Get started free
                </MagneticLink>
                <a className="btn btn-ghost btn-lg" href="#request-demo">
                  Book a demo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#top">
                <span className="brand-mark">F</span>
                FlowOps
              </a>
              <p>Projects, tasks, docs, goals, chat, dashboards, and automations in one company operating workspace.</p>
            </div>
            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#how-it-works">How it works</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Workspace</h4>
              <ul>
                <li>
                  <a href={LOGIN_URL}>Log in</a>
                </li>
                <li>
                  <a href={REGISTER_URL}>Create account</a>
                </li>
                <li>
                  <a href="#request-demo">Book a demo</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href={`${APP_URL}/privacy`}>Privacy Policy</a>
                </li>
                <li>
                  <a href={`${APP_URL}/terms`}>Terms of Service</a>
                </li>
                <li>
                  <a href="#security">Security &amp; trust</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} FlowOps. All rights reserved.</span>
            <span>One workspace for every team, project, and goal.</span>
          </div>
        </div>
      </footer>
      <ScrollAnimations />
    </>
  );
}
