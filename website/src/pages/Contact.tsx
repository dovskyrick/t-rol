import { useState, type FormEvent } from 'react';
import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';

// Sent via Formspree. The form ID comes from the build-time variable VITE_FORMSPREE_ID
// (GitHub repository variable), never from the repo.
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const about = useSite('about');
  const [f, setF] = useState({ name: '', email: '', organisation: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!FORMSPREE_ID) { setStatus('error'); return; }
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...f, site: 't-rol' }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch { setStatus('error'); }
  }

  return (
    <section className="section page-top">
      <div className="wrap split top">
        <div>
          <SectionHead label="Contact" title="Tell us about the task." />
          <p className="lead">What should the robot do, where, and how often? A few sentences are enough to start.</p>
          {about.email && <p className="mono">or write to <span className="select">{about.email}</span></p>}
        </div>
        {status === 'sent' ? (
          <div className="form-done">
            <h3>Thank you.</h3>
            <p>Your message has been sent. We will reply by email.</p>
          </div>
        ) : (
          <form className="form" onSubmit={send}>
            <label>Name<input value={f.name} onChange={set('name')} required autoComplete="name" /></label>
            <label>Email<input type="email" value={f.email} onChange={set('email')} required autoComplete="email" /></label>
            <label>Organisation <span className="muted">(optional)</span><input value={f.organisation} onChange={set('organisation')} autoComplete="organization" /></label>
            <label>Message<textarea rows={6} value={f.message} onChange={set('message')} required /></label>
            <label className="check">
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required />
              <span>I agree that these details are used to reply to my message, as described in the <a href="#privacy">privacy notice</a>.</span>
            </label>
            {status === 'error' && (
              <p className="error">{FORMSPREE_ID ? 'Something went wrong. Please try again.' : 'The contact form is not available yet.'}</p>
            )}
            <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
      </div>
    </section>
  );
}
