import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Reveal, Section } from './Section';
import { profile, socials } from '../data/content';

// EmailJS config — set these in a .env file (see .env.example / README).
// If they are missing, the form gracefully falls back to opening the user's
// mail client with the message pre-filled.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailJSConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const initialForm = { name: '', email: '', message: '' };

function FocusInput({ label, id, name, type = 'text', required, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);

  const inputStyle = {
    background: '#060a08',
    border: `1px solid ${focused ? '#00ff87' : 'rgba(0, 255, 135, 0.12)'}`,
    color: '#f0fff4',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 'var(--fs-sm)',
    padding: '12px 14px',
    borderRadius: 6,
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
    boxShadow: focused ? '0 0 0 2px rgba(0, 255, 135, 0.12)' : 'none',
  };

  const labelStyle = {
    color: '#3a5a42',
    fontSize: 11,
    marginBottom: 6,
    display: 'block',
    fontFamily: 'JetBrains Mono, monospace',
    letterSpacing: '0.04em',
  };

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        <span style={{ color: '#00ff87' }}>→ </span>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{ ...inputStyle, '::placeholder': { color: '#3a5a42' } }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}

function FocusTextarea({ label, id, name, required, rows, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);

  const textareaStyle = {
    background: '#060a08',
    border: `1px solid ${focused ? '#00ff87' : 'rgba(0, 255, 135, 0.12)'}`,
    color: '#f0fff4',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 'var(--fs-sm)',
    padding: '12px 14px',
    borderRadius: 6,
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
    resize: 'vertical',
    boxShadow: focused ? '0 0 0 2px rgba(0, 255, 135, 0.12)' : 'none',
  };

  const labelStyle = {
    color: '#3a5a42',
    fontSize: 11,
    marginBottom: 6,
    display: 'block',
    fontFamily: 'JetBrains Mono, monospace',
    letterSpacing: '0.04em',
  };

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        <span style={{ color: '#00ff87' }}>→ </span>
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={textareaStyle}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    // Fallback: no EmailJS keys → open the default mail client.
    if (!isEmailJSConfigured) {
      const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setFeedback('Opening your mail app so you can send the message…');
      setForm(initialForm);
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
          to_name: profile.name,
        },
        { publicKey: PUBLIC_KEY },
      );
      setStatus('success');
      setFeedback("Thanks! Your message has been sent — I'll get back to you soon.");
      setForm(initialForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setFeedback('Something went wrong. Please email me directly instead.');
    }
  };

  return (
    <Section id="contact">
      {/* Section header */}
      <Reveal>
        <div style={{ marginBottom: 'clamp(32px, 4vw, 56px)' }}>
          <div
            style={{
              color: '#00ff87',
              fontSize: 'var(--fs-sm)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 10,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            // GET IN TOUCH
          </div>
          <h2 style={{ color: '#f0fff4', fontSize: 'var(--fs-2xl)', fontWeight: 700, lineHeight: 1.2, marginBottom: 12 }}>
            Start a Conversation
          </h2>
          <p style={{ color: '#8aab90', fontSize: 'var(--fs-md)' }}>
            Have a project in mind or just want to say hi? Drop me a message.
          </p>
        </div>
      </Reveal>

      <div className="contact-grid">
        {/* Left: info panel */}
        <Reveal>
          <div className="glass" style={{ padding: '28px', height: '100%', boxSizing: 'border-box' }}>
            <div
              style={{
                color: '#00ff87',
                fontSize: 'var(--fs-xs)',
                letterSpacing: '0.1em',
                marginBottom: 12,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              // OPEN TO WORK
            </div>
            <h3
              style={{
                color: '#f0fff4',
                fontSize: 'var(--fs-lg)',
                fontWeight: 700,
                marginBottom: 16,
                lineHeight: 1.3,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              Let&apos;s build something
              <br />
              <span style={{ color: '#00ff87' }}>exceptional</span>
            </h3>
            <p
              style={{
                color: '#8aab90',
                fontSize: 'var(--fs-sm)',
                lineHeight: 1.7,
                marginBottom: 24,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              Available for projects, collaborations, and full-time roles. Response time under 24h.
            </p>

            <div style={{ marginBottom: 6 }}>
              <span
                style={{
                  color: '#3a5a42',
                  fontSize: 'var(--fs-xs)',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '0.08em',
                }}
              >
                EMAIL{' '}
              </span>
              <a
                href={`mailto:${profile.email}`}
                style={{
                  color: '#00d9ff',
                  fontSize: 'var(--fs-xs)',
                  textDecoration: 'none',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                {profile.email}
              </a>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span
                style={{
                  color: '#3a5a42',
                  fontSize: 'var(--fs-xs)',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '0.08em',
                }}
              >
                LOCATION{' '}
              </span>
              <span
                style={{
                  color: '#8aab90',
                  fontSize: 'var(--fs-xs)',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                {profile.location}
              </span>
            </div>

            <div style={{ borderTop: '1px solid rgba(0, 255, 135, 0.08)', paddingTop: 20 }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 0',
                    color: '#3a5a42',
                    fontSize: 'var(--fs-sm)',
                    textDecoration: 'none',
                    borderBottom: '1px solid rgba(0, 255, 135, 0.05)',
                    transition: 'color 0.2s',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#00ff87'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#3a5a42'; }}
                >
                  <span style={{ color: 'rgba(0, 255, 135, 0.4)' }}>→</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <div className="glass" style={{ padding: '28px' }}>
            <div
              style={{
                color: '#3a5a42',
                fontSize: 'var(--fs-xs)',
                marginBottom: 20,
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              <span style={{ color: '#00ff87' }}>$</span>
              {' ./send_message.sh --interactive'}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row" style={{ marginBottom: 'var(--gap-md)' }}>
                <FocusInput
                  label="Your Name"
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ikram Ullah"
                />
                <FocusInput
                  label="Email Address"
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <FocusTextarea
                  label="Message"
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project…"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary"
                style={{
                  width: '100%',
                  textAlign: 'center',
                  opacity: status === 'sending' ? 0.6 : 1,
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'sending' ? '// Sending…' : '// Send Message →'}
              </button>

              {feedback && (
                <p
                  role="status"
                  style={{
                    marginTop: 12,
                    fontSize: 'var(--fs-sm)',
                    color: status === 'error' ? '#ff4757' : '#00ff87',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {status === 'error' ? '[✗] ' : '[✓] '}
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
