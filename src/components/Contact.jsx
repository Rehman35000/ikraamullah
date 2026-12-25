import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { profile, socials } from '../data/content';

// EmailJS config — set these in .env file.
// Falls back to mailto if not configured.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailJSConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (!isEmailJSConfigured) {
      const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 5000);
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
      setForm(initialForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputStyle = {
    background: '#080808',
    border: '1px solid #0a2a0a',
    color: '#7fff7f',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: '13px',
    padding: '10px 14px',
    borderRadius: '3px',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  };

  return (
    <section
      id="contact"
      style={{ padding: '80px 24px', maxWidth: '1000px', margin: '0 auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ marginBottom: '40px', fontFamily: 'JetBrains Mono, monospace' }}>
          <div style={{ color: '#3d7d3d', fontSize: '12px', marginBottom: '4px' }}>
            ┌──(root㉿ikram)-[~/contact]
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#00ff41' }}>└─$</span>
            <span style={{ color: '#7fff7f', fontSize: '14px' }}>
              ssh contact@ikramullah.dev
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 320px) 1fr',
            gap: '24px',
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <div className="terminal" style={{ height: '100%' }}>
              <div className="terminal-header">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
                <span
                  style={{
                    marginLeft: '12px',
                    color: '#3d7d3d',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  connection.info
                </span>
              </div>
              <div
                style={{
                  padding: '20px',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                }}
              >
                <div
                  style={{
                    color: '#00ff41',
                    fontSize: '14px',
                    marginBottom: '16px',
                    textShadow: '0 0 8px #00ff4155',
                  }}
                >
                  Let&apos;s work together
                </div>
                <div
                  style={{
                    color: '#7fff7f',
                    lineHeight: '1.7',
                    marginBottom: '20px',
                    fontSize: '12px',
                  }}
                >
                  Open to new projects, collaborations and full-time roles. Response time:
                  &lt; 24h.
                </div>

                <div style={{ marginBottom: '8px' }}>
                  <span style={{ color: '#3d7d3d' }}>email:</span>
                  <a
                    href={`mailto:${profile.email}`}
                    style={{
                      color: '#00d9ff',
                      textDecoration: 'none',
                      marginLeft: '8px',
                      fontSize: '11px',
                    }}
                  >
                    {profile.email}
                  </a>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <span style={{ color: '#3d7d3d' }}>location:</span>
                  <span style={{ color: '#7fff7f', marginLeft: '8px' }}>
                    {profile.location}
                  </span>
                </div>

                <div style={{ color: '#3d7d3d', marginBottom: '10px', fontSize: '11px' }}>
                  {'─'.repeat(16)}
                </div>
                <div style={{ color: '#3d7d3d', fontSize: '11px', marginBottom: '8px' }}>
                  social links:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: '#3d7d3d',
                        fontSize: '11px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#00ff41')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#3d7d3d')}
                    >
                      <span style={{ color: '#00ff4166' }}>→</span> {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <div className="terminal">
              <div className="terminal-header">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
                <span
                  style={{
                    marginLeft: '12px',
                    color: '#3d7d3d',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  send_message.sh
                </span>
              </div>
              <div style={{ padding: '20px' }}>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '12px',
                    color: '#3d7d3d',
                    marginBottom: '16px',
                  }}
                >
                  <span style={{ color: '#00ff41' }}>$</span> ./send_message.sh
                  --interactive
                </div>
                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                >
                  <div
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}
                    className="form-row"
                  >
                    <div>
                      <label
                        style={{
                          display: 'block',
                          color: '#3d7d3d',
                          fontSize: '11px',
                          fontFamily: 'JetBrains Mono, monospace',
                          marginBottom: '6px',
                        }}
                      >
                        <span style={{ color: '#00ff41' }}>→</span> name:
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        style={inputStyle}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#00ff4155';
                          e.target.style.boxShadow = '0 0 8px #00ff4122';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#0a2a0a';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          color: '#3d7d3d',
                          fontSize: '11px',
                          fontFamily: 'JetBrains Mono, monospace',
                          marginBottom: '6px',
                        }}
                      >
                        <span style={{ color: '#00ff41' }}>→</span> email:
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        style={inputStyle}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#00ff4155';
                          e.target.style.boxShadow = '0 0 8px #00ff4122';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#0a2a0a';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        color: '#3d7d3d',
                        fontSize: '11px',
                        fontFamily: 'JetBrains Mono, monospace',
                        marginBottom: '6px',
                      }}
                    >
                      <span style={{ color: '#00ff41' }}>→</span> message:
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell me about your project..."
                      style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#00ff4155';
                        e.target.style.boxShadow = '0 0 8px #00ff4122';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#0a2a0a';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {status === 'success' && (
                    <div
                      style={{
                        color: '#00ff41',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono, monospace',
                        padding: '10px',
                        background: '#001a00',
                        border: '1px solid #00ff4133',
                        borderRadius: '3px',
                      }}
                    >
                      [✓] Message transmitted successfully. Awaiting response...
                    </div>
                  )}
                  {status === 'error' && (
                    <div
                      style={{
                        color: '#ff0040',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono, monospace',
                        padding: '10px',
                        background: '#1a0008',
                        border: '1px solid #ff004033',
                        borderRadius: '3px',
                      }}
                    >
                      [✗] Transmission failed. Try direct email instead.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    style={{
                      background: status === 'sending' ? '#001a00' : '#00ff41',
                      color: status === 'sending' ? '#00ff41' : '#000000',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '13px',
                      fontWeight: 'bold',
                      padding: '12px 24px',
                      border:
                        status === 'sending'
                          ? '1px solid #00ff4133'
                          : '1px solid #00ff41',
                      borderRadius: '3px',
                      cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                      letterSpacing: '0.05em',
                      transition: 'all 0.2s',
                      boxShadow: status !== 'sending' ? '0 0 15px #00ff4166' : 'none',
                    }}
                    onMouseEnter={(e) => {
                      if (status !== 'sending')
                        e.currentTarget.style.boxShadow = '0 0 25px #00ff41';
                    }}
                    onMouseLeave={(e) => {
                      if (status !== 'sending')
                        e.currentTarget.style.boxShadow = '0 0 15px #00ff4166';
                    }}
                  >
                    {status === 'sending' ? '[ transmitting... ]' : './send_message.sh'}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 640px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
