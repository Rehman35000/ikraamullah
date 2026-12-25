import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { chatFallback, chatKnowledge, profile } from '../data/content';

const WELCOME =
  "Hi! 👋 I'm Ikram's portfolio assistant. Ask me about his skills, projects, experience or how to get in touch.";

/** Pick the best canned answer from the knowledge base. */
function getAnswer(input) {
  const text = input.toLowerCase();
  const match = chatKnowledge.find((entry) =>
    entry.keywords.some((kw) => text.includes(kw)),
  );
  return match ? match.answer : chatFallback;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: WELCOME }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  // Keep the latest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);

    // Simulate a short "thinking" delay before replying.
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getAnswer(text) }]);
      setTyping(false);
    }, 650);
  };

  const fabStyle = {
    position: 'fixed',
    bottom: 24,
    right: 24,
    zIndex: 50,
    width: 52,
    height: 52,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: open
      ? 'rgba(0, 255, 135, 0.15)'
      : 'rgba(0, 255, 135, 0.1)',
    border: `1px solid ${open ? 'rgba(0,255,135,0.5)' : 'rgba(0,255,135,0.25)'}`,
    borderRadius: 8,
    color: '#00ff87',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 'var(--fs-md)',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: open
      ? '0 0 20px rgba(0, 255, 135, 0.25)'
      : '0 0 10px rgba(0, 255, 135, 0.08)',
    transition: 'all 0.2s',
    letterSpacing: '0.02em',
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Chat about Ikram'}
        style={fabStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 0 24px rgba(0,255,135,0.35)';
          e.currentTarget.style.borderColor = 'rgba(0,255,135,0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = open
            ? '0 0 20px rgba(0,255,135,0.25)'
            : '0 0 10px rgba(0,255,135,0.08)';
          e.currentTarget.style.borderColor = open
            ? 'rgba(0,255,135,0.5)'
            : 'rgba(0,255,135,0.25)';
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'chat'}
            initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 20, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {open ? '✕' : '>_'}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              bottom: 86,
              right: 24,
              zIndex: 50,
              width: 'min(360px, calc(100vw - 48px))',
              height: 440,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: 10,
              background: '#060a08',
              border: '1px solid rgba(0, 255, 135, 0.18)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 255, 135, 0.06)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                borderBottom: '1px solid rgba(0, 255, 135, 0.1)',
                background: '#0a110e',
                padding: '12px 16px',
                flexShrink: 0,
              }}
            >
              {/* Terminal dots */}
              <span className="dot dot-r" style={{ width: 10, height: 10 }} />
              <span className="dot dot-y" style={{ width: 10, height: 10 }} />
              <span className="dot dot-g" style={{ width: 10, height: 10 }} />
              <span
                style={{
                  marginLeft: 8,
                  color: '#3a5a42',
                  fontSize: 'var(--fs-xs)',
                  fontFamily: 'JetBrains Mono, monospace',
                  flex: 1,
                }}
              >
                {profile.firstName}@assistant:~
              </span>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#00ff87',
                    boxShadow: '0 0 6px #00ff87',
                  }}
                />
                <span style={{ color: '#00ff87', fontSize: 9, fontFamily: 'JetBrains Mono, monospace' }}>
                  ONLINE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#3a5a42',
                  cursor: 'pointer',
                  fontSize: 14,
                  lineHeight: 1,
                  padding: '0 0 0 8px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ff4757'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#3a5a42'; }}
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      maxWidth: '85%',
                      padding: '8px 12px',
                      borderRadius: 6,
                      fontSize: 'var(--fs-sm)',
                      lineHeight: 1.55,
                      fontFamily: 'JetBrains Mono, monospace',
                      ...(m.role === 'user'
                        ? {
                            background: 'rgba(0, 255, 135, 0.12)',
                            color: '#f0fff4',
                            border: '1px solid rgba(0, 255, 135, 0.2)',
                            borderBottomRightRadius: 2,
                          }
                        : {
                            background: 'rgba(0, 0, 0, 0.3)',
                            color: '#8aab90',
                            border: '1px solid rgba(0, 255, 135, 0.08)',
                            borderBottomLeftRadius: 2,
                          }),
                    }}
                  >
                    <span
                      style={{
                        color: m.role === 'user' ? '#00ff87' : '#3a5a42',
                        fontSize: 9,
                        display: 'block',
                        marginBottom: 2,
                        letterSpacing: '0.08em',
                      }}
                    >
                      {m.role === 'user' ? '[you]' : '[AI]'}
                    </span>
                    {m.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div
                    style={{
                      padding: '8px 14px',
                      borderRadius: 6,
                      borderBottomLeftRadius: 2,
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(0, 255, 135, 0.08)',
                      display: 'flex',
                      gap: 4,
                      alignItems: 'center',
                    }}
                  >
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background: '#00ff87',
                          opacity: 0.5,
                          animation: 'blink 1s step-end infinite',
                          animationDelay: `${d * 0.2}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              style={{
                borderTop: '1px solid rgba(0, 255, 135, 0.1)',
                background: '#0a110e',
                padding: '10px 12px',
                display: 'flex',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <span style={{ color: '#00ff87', fontSize: 'var(--fs-sm)', alignSelf: 'center', flexShrink: 0 }}>
                {'>'}
              </span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything…"
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#f0fff4',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 'var(--fs-sm)',
                }}
              />
              <button
                type="submit"
                aria-label="Send message"
                style={{
                  background: 'rgba(0, 255, 135, 0.1)',
                  border: '1px solid rgba(0, 255, 135, 0.2)',
                  color: '#00ff87',
                  borderRadius: 4,
                  width: 32,
                  height: 28,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  flexShrink: 0,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0,255,135,0.2)';
                  e.currentTarget.style.borderColor = '#00ff87';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0,255,135,0.1)';
                  e.currentTarget.style.borderColor = 'rgba(0,255,135,0.2)';
                }}
              >
                ↵
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
