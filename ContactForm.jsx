import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { services } from '../data/content';

const initial = { name: '', email: '', phone: '', company: '', service: '', message: '', website: '' };
const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const whatsappUrl = useMemo(() => {
    if (!whatsappNumber) return '';
    const message = [
      'Hello ParaRobo, I would like to discuss a project.',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Company: ${form.company || 'Not provided'}`,
      `Service: ${form.service}`,
      `Project details: ${form.message}`,
    ].join('\n');
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [form]);

  function update(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setState('loading');
    setError('');
    try {
      const response = await fetch(`${apiBase}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Unable to submit your enquiry. Please try again.');
      setState('success');
      setForm(initial);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <CheckCircle2 size={34} />
        <h3>Enquiry submitted.</h3>
        <p>Your details have been recorded. Thank you for sharing your project with ParaRobo.</p>
        <button className="text-link" type="button" onClick={() => setState('idle')}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Your name<input name="name" value={form.name} onChange={update} required minLength={2} maxLength={120} autoComplete="name" placeholder="Full name" /></label>
        <label>Work email<input name="email" type="email" value={form.email} onChange={update} required maxLength={254} autoComplete="email" placeholder="you@company.com" /></label>
        <label>Phone number<input name="phone" type="tel" value={form.phone} onChange={update} required minLength={7} maxLength={30} autoComplete="tel" placeholder="+91 98765 43210" /></label>
        <label>Company name <span className="optional">(optional)</span><input name="company" value={form.company} onChange={update} maxLength={160} autoComplete="organization" placeholder="Your organisation" /></label>
        <label className="form-wide">What can we help you with?<select name="service" value={form.service} onChange={update} required><option value="">Choose a service</option>{services.map(service => <option key={service.slug} value={service.title}>{service.title}</option>)}</select></label>
        <label className="form-wide">Tell us about your project<textarea name="message" value={form.message} onChange={update} required minLength={10} maxLength={5000} rows={4} placeholder="A little about what you're looking to build..." /></label>
        <label className="honeypot" aria-hidden="true">Website<input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-submit">
        <p>By submitting, you agree to be contacted about this enquiry.</p>
        <div className="form-submit-actions">
          <button className="button button-green" type="submit" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={16} /></button>
          {whatsappUrl && <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>}
        </div>
      </div>
    </form>
  );
}
