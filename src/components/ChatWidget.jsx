import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { chatFallback, chatKnowledge, profile } from '../data/content';

const WELCOME =
  "[IKRAM-OS] Portfolio assistant online. Query about skills, projects, experience or contact.";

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

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Chat about Ikram'}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 50,
          width: '48px',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0d0d0d',
          border: '1px solid #00ff4133',
          borderRadius: '3px',
          color: '#00ff41',
          fontSize: '18px',
          cursor: 'pointer',
          fontFamily: 'JetBrains Mono, monospace',
          boxShadow: '0 0 15px #00ff4111',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00ff41';
          e.currentTarget.style.boxShadow = '0 0 20px #00ff4133';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#00ff4133';
          e.currentTarget.style.boxShadow = '0 0 15px #00ff4111';
        }}
      >
        {open ? '✕' : '>_'}
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              bottom: '84px',
              right: '24px',
              zIndex: 50,
              width: '360px',
              maxWidth: 'calc(100vw - 48px)',
              height: '460px',
              display: 'flex',
              flexDirection: 'column',
              background: '#0d0d0d',
              border: '1px solid #00ff4133',
              borderRadius: '6px',
              overflow: 'hidden',
              boxShadow: '0 0 30px #00ff4111, 0 20px 60px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#111111',
                borderBottom: '1px solid #0a2a0a',
                padding: '10px 14px',
              }}
            >
              <span className="terminal-dot terminal-dot-red" />
              <span className="terminal-dot terminal-dot-yellow" />
              <span className="terminal-dot terminal-dot-green" />
              <span
                style={{
                  marginLeft: '8px',
                  color: '#3d7d3d',
                  fontSize: '11px',
                  fontFamily: 'JetBrains Mono, monospace',
                  flex: 1,
                }}
              >
                portfolio-assistant.sh
              </span>
              {/* Status dot */}
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#00ff41',
                  boxShadow: '0 0 6px #00ff41',
                }}
              />
              <span
                style={{
                  color: '#00ff41',
                  fontSize: '10px',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                ONLINE
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#3d7d3d',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  padding: '0 4px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#ff0040')}
                onMouseLeave={(e) => (e.target.style.color = '#3d7d3d')}
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                scrollbarWidth: 'thin',
                scrollbarColor: '#00ff4133 transparent',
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
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '11px',
                      lineHeight: '1.6',
                      padding: '8px 12px',
                      borderRadius: '3px',
                      ...(m.role === 'user'
                        ? {
                            background: '#001a1a',
                            border: '1px solid #00d9ff33',
                            color: '#00d9ff',
                          }
                        : {
                            background: '#001a00',
                            border: '1px solid #00ff4133',
                            color: '#7fff7f',
                          }),
                    }}
                  >
                    {m.role === 'bot' && (
                      <span style={{ color: '#00ff41', marginRight: '6px' }}>
                        [IKRAM-OS]
                      </span>
                    )}
                    {m.role === 'user' && (
                      <span style={{ color: '#00d9ff', marginRight: '6px' }}>
                        [you]
                      </span>
                    )}
                    {m.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div
                    style={{
                      background: '#001a00',
                      border: '1px solid #00ff4133',
                      borderRadius: '3px',
                      padding: '8px 12px',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '11px',
                      color: '#00ff41',
                    }}
                  >
                    [IKRAM-OS] processing
                    <span style={{ animation: 'blink 1s step-end infinite' }}>
                      {' '}
                      ▮
                    </span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              style={{
                borderTop: '1px solid #0a2a0a',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#080808',
              }}
            >
              <span
                style={{
                  color: '#00ff41',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                  flexShrink: 0,
                }}
              >
                $
              </span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ask me anything..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#7fff7f',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                aria-label="Send message"
                style={{
                  background: 'none',
                  border: '1px solid #00ff4133',
                  color: '#00ff41',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#001a00';
                  e.currentTarget.style.boxShadow = '0 0 8px #00ff4133';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                SEND
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
