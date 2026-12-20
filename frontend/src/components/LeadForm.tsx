'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const API_URL = process.env.NEXT_PUBLIC_LANDING_API_URL || 'http://localhost:4010';

const TEAM_SIZES = ['1-10', '11-50', '51-200', '201-1000', '1000+'];

export default function LeadForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');
    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, teamSize, message, source: 'landing', website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error?.message || `Request failed (${res.status})`);
      }
      setFeedback(data?.message || "Thanks! We'll get back to you shortly.");
      setStatus('success');
    } catch (err: any) {
      setFeedback(
        err instanceof TypeError
          ? 'Could not reach the contact service. Please try again in a moment.'
          : err?.message || 'Something went wrong. Please try again.',
      );
      setStatus('error');
    }
  }

  function resetForm() {
    setName('');
    setEmail('');
    setCompany('');
    setTeamSize('');
    setMessage('');
    setWebsite('');
    setFeedback('');
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <div className="contact-card" aria-live="polite">
        <div className="success-state">
          <div className="success-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h4>Request received</h4>
          <p>{feedback}</p>
          <button type="button" className="btn btn-outline" onClick={resetForm}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-card" id="request-demo">
      <h3>Book a walkthrough</h3>
      <p className="sub">Tell us about your AP workflow and we&apos;ll show you InvoiceFlow on your own invoice emails.</p>
      <form onSubmit={onSubmit} noValidate={false}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="lead-name">
              Full name <span className="req">*</span>
            </label>
            <input
              id="lead-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={120}
            />
          </div>
          <div className="form-field">
            <label htmlFor="lead-email">
              Work email <span className="req">*</span>
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={200}
            />
          </div>
          <div className="form-field">
            <label htmlFor="lead-company">Company</label>
            <input
              id="lead-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Northwind Labs"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              maxLength={160}
            />
          </div>
          <div className="form-field">
            <label htmlFor="lead-size">Invoices per month</label>
            <select id="lead-size" name="teamSize" value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
              <option value="">Select volume</option>
              {TEAM_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field full">
            <label htmlFor="lead-message">What does your AP process look like?</label>
            <textarea
              id="lead-message"
              name="message"
              placeholder="We receive ~400 vendor invoices per month across two shared Gmail inboxes and reconcile them in spreadsheets..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={2000}
            />
          </div>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="lead-website">Website</label>
            <input
              id="lead-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
        </div>

        <div className="form-foot">
          {status === 'error' && feedback && (
            <div className="form-banner error" role="alert">
              {feedback}
            </div>
          )}
          <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending request...' : 'Request a walkthrough'}
            {status !== 'submitting' && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </button>
          <div className="form-note">No spam. We only use your details to respond to this request.</div>
        </div>
      </form>
    </div>
  );
}
