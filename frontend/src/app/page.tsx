import LeadForm from '@/components/LeadForm';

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
  shield: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  link: 'M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5m8.156-2.5l1.5-1.5a4 4 0 015.656 5.656l-3 3a4 4 0 01-5.656 0',
  card: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z',
  chat: 'M8 10h.01M12 10h.01M16 10h.01M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z',
  check: 'M20 6L9 17l-5-5',
  bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
  lock: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  server: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7c0-2.21-3.582-4-8-4S4 4.79 4 7zm0 5c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4',
  history: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z',
  upload: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 9l5-5 5 5m-5-5v12',
  globe: 'M3 12a9 9 0 1018 0 9 9 0 00-18 0zm0 0h18M12 3a15.3 15.3 0 010 18M12 3a15.3 15.3 0 000 18',
};

const FEATURES = [
  {
    icon: ICONS.inbox,
    title: 'Gmail & IMAP ingestion',
    body: 'Connect a Gmail inbox with one-click OAuth or any IMAP mailbox with an app password. InvoiceFlow reads incoming mail and attachments automatically.',
  },
  {
    icon: ICONS.scan,
    title: 'Structured invoice extraction',
    body: 'Vendor, invoice number, dates, PO, currency, tax, totals, line items, and bank details are pulled out of PDFs and email bodies into clean records.',
  },
  {
    icon: ICONS.shield,
    title: 'Duplicate & fraud detection',
    body: 'Catch duplicate invoice numbers and files, changed bank accounts, unverified vendors, and tax or line-item totals that do not add up.',
  },
  {
    icon: ICONS.link,
    title: 'PO & vendor matching',
    body: 'Match each invoice against purchase orders and known vendors. Flag missing POs, vendor mismatches, over-billing, and unexpected amounts.',
  },
  {
    icon: ICONS.card,
    title: 'Payments & reconciliation',
    body: 'Record payments against one or more invoices, surface unmatched or duplicate payments, and keep invoice status in sync with the ledger.',
  },
  {
    icon: ICONS.chat,
    title: 'Reminders & AI assistant',
    body: 'See what is due this week, overdue today, or at risk. Ask questions about your payables in plain English and get answers from your workspace data.',
  },
];

const STEPS = [
  {
    title: 'Connect your AP mailbox',
    body: 'Link a Gmail account through OAuth or add an IMAP mailbox. You can also upload invoices directly from the admin panel.',
  },
  {
    title: 'Let InvoiceFlow extract & validate',
    body: 'Every email and attachment is parsed into an invoice record, deduplicated, and checked against a library of AP audit rules.',
  },
  {
    title: 'Reconcile, pay & audit',
    body: 'Allocate payments, review open findings, track overdue balances, and export a clean audit trail for month-end.',
  },
];

const AUDIT_ITEMS = [
  { title: 'Duplicate invoice number', detail: 'INV-2048 appears twice from the same vendor', sev: 'High', cls: 'sev-high' },
  { title: 'Bank account changed', detail: 'Vendor bank details differ from the last approved invoice', sev: 'High', cls: 'sev-high' },
  { title: 'Missing purchase order', detail: 'Invoice total exceeds the approval threshold with no PO on file', sev: 'Medium', cls: 'sev-med' },
  { title: 'Signed & matched', detail: 'Invoice INV-2041 matched PO-118 and recorded payment in full', sev: 'Resolved', cls: 'sev-ok' },
];

const SECURITY = [
  { icon: ICONS.lock, title: 'Scoped OAuth access', body: "Gmail access is read-only and limited to the scope you approve on Google's consent screen. Disconnect at any time." },
  { icon: ICONS.server, title: 'Workspace isolation', body: 'Tenants, invoices, mailboxes, and audit findings are isolated per workspace with authenticated API access.' },
  { icon: ICONS.shield, title: 'Protected credentials', body: 'Passwords are stored as salted scrypt hashes. OAuth tokens stay in the backend and are never exposed to the browser.' },
  { icon: ICONS.history, title: 'Full activity trail', body: 'Every ingest, sync, audit run, payment, and status change is recorded in an activity log you can review.' },
];

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    cadence: 'forever',
    desc: 'For trying InvoiceFlow on your own mailbox and first invoices.',
    cta: 'Start free',
    href: REGISTER_URL,
    featured: false,
    features: ['1 mailbox connection', 'Up to 50 invoices / month', 'Core audit rules', 'Invoice PDF uploads', 'Email reminders feed'],
  },
  {
    name: 'Growth',
    price: '$49',
    cadence: 'per month',
    desc: 'For lean finance teams processing invoices every week.',
    cta: 'Start free trial',
    href: REGISTER_URL,
    featured: true,
    features: ['3 mailbox connections', 'Up to 1,000 invoices / month', 'All audit rules & findings', 'Payment reconciliation & allocation', 'AI workspace assistant', 'Priority email support'],
  },
  {
    name: 'Scale',
    price: 'Custom',
    cadence: 'annual billing',
    desc: 'For multi-entity teams that need volume, controls, and onboarding.',
    cta: 'Talk to sales',
    href: '#request-demo',
    featured: false,
    features: ['Unlimited mailboxes & volume', 'SSO and role-based access', 'Audit exports & custom rules', 'Dedicated onboarding', 'Support SLA'],
  },
];

const FAQS = [
  {
    q: 'Which email providers can I connect?',
    a: 'Gmail accounts can connect with one-click Google OAuth. Any mailbox that supports IMAP — Outlook / Microsoft 365, Zoho, Yahoo, Google Workspace, or a custom domain — works through the IMAP connection form using your provider host and an app password. You can also upload invoice files directly.',
  },
  {
    q: 'What happens to my emails and attachments?',
    a: 'InvoiceFlow reads messages from the mailbox folders you configure, stores the email metadata and extracted invoice records in your workspace database, and keeps invoice attachments for processing. We never sell your data or use it for advertising. See the Privacy Policy for details on Google Limited Use.',
  },
  {
    q: 'How accurate is invoice extraction?',
    a: 'InvoiceFlow uses a deterministic parser for common invoice layouts, totals, dates, invoice numbers, PO numbers, and bank details, with an optional LLM fallback when configured. Extraction confidence is visible and every extracted field stays reviewable in the admin panel.',
  },
  {
    q: 'Does it send payments automatically?',
    a: 'No. InvoiceFlow records payments and allocations you enter, and it flags issues before money goes out the door. It does not connect to your bank or initiate transfers.',
  },
  {
    q: 'Can I cancel or disconnect a mailbox later?',
    a: 'Yes. Gmail can be disconnected from the Inbox page, which stops access and clears stored OAuth tokens. You remain in control of your workspace data and can request deletion at any time.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes — the Starter plan is free and lets you connect one mailbox and process up to 50 invoices per month so you can test the audit checks on real invoices.',
  },
];

export default function LandingPage() {
  return (
    <>
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#top" aria-label="InvoiceFlow AI home">
            <span className="brand-mark">L</span>
            InvoiceFlow AI
            <small>AP Audit</small>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#security">Security</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-ghost" href={LOGIN_URL}>
              Sign in
            </a>
            <a className="btn btn-primary" href={REGISTER_URL}>
              Start free
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                AI-powered accounts payable audit
              </div>
              <h1>
                Turn invoice inbox chaos into <span className="grad">audit-ready books.</span>
              </h1>
              <p className="hero-sub">
                InvoiceFlow AI reads invoice emails from Gmail or any IMAP mailbox, extracts every invoice field, reconciles payments,
                and flags duplicates, fraud, and PO mismatches before money leaves your account.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-primary btn-lg" href={REGISTER_URL}>
                  Create your workspace
                  <Icon d={ICONS.arrow} size={17} />
                </a>
                <a className="btn btn-ghost btn-lg" href="#request-demo">
                  Book a walkthrough
                </a>
              </div>
              <ul className="hero-points">
                <li>
                  <Icon d={ICONS.check} size={15} /> Gmail OAuth &amp; IMAP in minutes
                </li>
                <li>
                  <Icon d={ICONS.check} size={15} /> No card required
                </li>
                <li>
                  <Icon d={ICONS.check} size={15} /> Your data stays in your workspace
                </li>
              </ul>
            </div>

            <div className="preview-shell" aria-hidden="true">
              <div className="preview-glow" />
              <div className="float-chip chip-a">
                <span className="chip-icon">
                  <Icon d={ICONS.shield} size={15} />
                </span>
                <span>
                  Duplicate blocked
                  <small>INV-2048 · same vendor &amp; amount</small>
                </span>
              </div>
              <div className="float-chip chip-b">
                <span className="chip-icon">
                  <Icon d={ICONS.check} size={15} />
                </span>
                <span>
                  Payment matched
                  <small>PO-118 · INV-2041 · $4,820.00</small>
                </span>
              </div>
              <div className="preview-card">
                <div className="preview-top">
                  <div className="preview-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="preview-title">Payables overview · This month</div>
                  <div className="preview-pill">Live</div>
                </div>
                <div className="preview-stats">
                  <div className="stat">
                    <div className="stat-label">Invoices</div>
                    <div className="stat-value">248</div>
                    <div className="stat-delta">+18 this week</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Open findings</div>
                    <div className="stat-value">7</div>
                    <div className="stat-delta warn">3 high priority</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Due in 7 days</div>
                    <div className="stat-value">$38.4k</div>
                    <div className="stat-delta">12 invoices</div>
                  </div>
                </div>
                <div className="preview-list">
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Acme Cloud Services</div>
                      <div className="invoice-meta">INV-2041 · PO-118 · Due Dec 28</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">$4,820.00</div>
                      <span className="tag tag-green">Matched</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Northwind Supplies</div>
                      <div className="invoice-meta">INV-2048 · Due Dec 22</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">$1,260.00</div>
                      <span className="tag tag-red">Duplicate</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Meridian Freight</div>
                      <div className="invoice-meta">INV-2053 · No PO on file</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">$9,115.50</div>
                      <span className="tag tag-amber">Needs PO</span>
                    </div>
                  </div>
                  <div className="invoice-row">
                    <div className="invoice-main">
                      <div className="invoice-vendor">Brightline Media</div>
                      <div className="invoice-meta">INV-2055 · Bank details changed</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-amount">$2,300.00</div>
                      <span className="tag tag-red">Review</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="trust-bar" aria-label="Highlights">
          <div className="container">
            <div className="trust-item">
              <Icon d={ICONS.inbox} />
              Gmail OAuth &amp; IMAP sync
            </div>
            <div className="trust-item">
              <Icon d={ICONS.bolt} />
              Real-time extraction
            </div>
            <div className="trust-item">
              <Icon d={ICONS.shield} />
              20+ audit checks
            </div>
            <div className="trust-item">
              <Icon d={ICONS.globe} />
              Multi-currency invoices
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section" id="features">
          <div className="container">
            <div className="section-head">
              <div className="kicker">Everything AP needs</div>
              <h2>From shared inbox to clean ledger, without the spreadsheet chase</h2>
              <p>One workspace for your invoice inbox, vendor records, payments, and audit findings.</p>
            </div>
            <div className="features-grid">
              {FEATURES.map((f) => (
                <article className="feature-card" key={f.title}>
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

        {/* How it works */}
        <section className="section section-soft" id="how-it-works">
          <div className="container">
            <div className="section-head">
              <div className="kicker">How it works</div>
              <h2>Up and running in three steps</h2>
              <p>No lengthy implementation. Connect a mailbox and let InvoiceFlow build your audit trail.</p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <article className="step-card" key={s.title}>
                  <div className="step-num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Split: audit showcase */}
        <section className="section" id="audit">
          <div className="container split">
            <div>
              <div className="kicker">Built-in audit engine</div>
              <h2>Every invoice leaves an audit trail</h2>
              <p className="lead">
                InvoiceFlow checks each incoming invoice against the things that actually cost AP teams money — and keeps every
                finding documented until someone resolves it.
              </p>
              <ul className="check-list">
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Duplicate detection</strong> across invoice numbers, vendors, and uploaded files.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Vendor risk checks</strong> for unverified suppliers, blocked vendors, and bank-account changes.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Math &amp; tax validation</strong> between line items, tax, subtotal, and invoice total.
                  </span>
                </li>
                <li>
                  <span className="check">
                    <Icon d={ICONS.check} size={13} />
                  </span>
                  <span>
                    <strong>Payment reconciliation</strong> for partial payments, overpayments, duplicates, and unmatched credits.
                  </span>
                </li>
              </ul>
            </div>

            <div className="audit-panel">
              <div className="audit-panel-head">
                <span>Audit findings</span>
                <span className="tag tag-indigo">Auto-run on ingest</span>
              </div>
              <div className="audit-panel-body">
                {AUDIT_ITEMS.map((item) => (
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

        {/* Security */}
        <section className="section section-dark" id="security">
          <div className="container">
            <div className="section-head">
              <div className="kicker">Security &amp; trust</div>
              <h2>Your invoice data is sensitive. We treat it that way.</h2>
              <p>Least-privilege mailbox access, isolated workspaces, and a complete activity log.</p>
            </div>
            <div className="security-grid">
              {SECURITY.map((s) => (
                <article className="security-card" key={s.title}>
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
            <div className="section-head">
              <div className="kicker">Pricing</div>
              <h2>Simple pricing that scales with your inbox</h2>
              <p>Start free on real invoices. Upgrade when your team is ready for more volume and controls.</p>
            </div>
            <div className="pricing-grid">
              {PLANS.map((plan) => (
                <article className={`price-card${plan.featured ? ' featured' : ''}`} key={plan.name}>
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

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head">
              <div className="kicker">FAQ</div>
              <h2>Questions, answered</h2>
              <p>Everything you need to know before connecting your first mailbox.</p>
            </div>
            <div className="faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section section-soft" id="contact">
          <div className="container contact-wrap">
            <div className="contact-info">
              <div className="kicker">Talk to us</div>
              <h2>See InvoiceFlow on your own invoices</h2>
              <p>
                We&apos;ll help you connect a mailbox, run your first audit, and see exactly which invoices need attention before
                payment.
              </p>
              <ul className="contact-points">
                <li>
                  <Icon d={ICONS.sparkle} size={17} />
                  30-minute walkthrough tailored to your AP workflow
                </li>
                <li>
                  <Icon d={ICONS.upload} size={17} />
                  We can review a sample of your invoice emails with you
                </li>
                <li>
                  <Icon d={ICONS.inbox} size={17} />
                  Guidance on Gmail OAuth or IMAP setup for your provider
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
            <div className="cta-band">
              <div>
                <h2>Ready to audit your next invoice?</h2>
                <p>Create a workspace in under a minute. No demo data, no card required.</p>
              </div>
              <div className="cta-actions">
                <a className="btn btn-white btn-lg" href={REGISTER_URL}>
                  Start free
                </a>
                <a className="btn btn-ghost btn-lg" href="#request-demo">
                  Book a walkthrough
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
                <span className="brand-mark">L</span>
                InvoiceFlow AI
              </a>
              <p>Invoice email ingestion, extraction, payment reconciliation, and AP audit in one admin workspace.</p>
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
                  <a href={LOGIN_URL}>Sign in</a>
                </li>
                <li>
                  <a href={REGISTER_URL}>Create account</a>
                </li>
                <li>
                  <a href="#request-demo">Book a walkthrough</a>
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
                  <a href={`${APP_URL}/privacy#google-user-data`}>Google data use</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} InvoiceFlow AI. All rights reserved.</span>
            <span>
              Gmail data use complies with the Google API Services User Data Policy, including Limited Use.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
