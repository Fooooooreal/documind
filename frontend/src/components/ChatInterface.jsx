import { useState, useRef, useEffect, useCallback } from 'react'
import useChat from '../hooks/useChat'
import ChatMessage from './ChatMessage'
import ThinkingIndicator from './ThinkingIndicator'

const SUGGESTIONS = [
  'Give me a summary',
  'What are the key points?',
  'Are there any red flags?',
  'What conclusions does it reach?',
]

export default function ChatInterface({ documentId }) {
  const { messages, loading, send } = useChat(documentId)
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)
  const inputRef  = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, loading])

  useEffect(() => { inputRef.current?.focus() }, [])

  const handleSend = useCallback((text) => {
    const q = (text ?? input).trim()
    if (!q || loading) return
    send(q)
    setInput('')
  }, [input, loading, send])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }, [handleSend])

  return (
    <div style={s.container}>
      {/* Messages */}
      <div ref={scrollRef} style={s.scroll}>
        <div style={s.inner}>
          {messages.length === 0 && !loading && (
            <div style={s.empty}>
              <div style={s.emptyIcon}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M4 6h12l6 6v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" stroke="var(--accent)" strokeWidth="1.8" strokeLinejoin="round"/>
                  <path d="M16 6v6h6" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="7" y1="15" x2="18" y2="15" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round"/>
                  <line x1="7" y1="19" x2="14" y2="19" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
              <h2 style={s.emptyTitle}>What would you like to know?</h2>
              <p style={s.emptyHint}>Try one of these or ask your own question</p>
              <div style={s.chips}>
                {SUGGESTIONS.map(q => (
                  <button key={q} style={s.chip} onClick={() => handleSend(q)}>{q}</button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}
          {loading && <ThinkingIndicator />}
        </div>
      </div>

      {/* Input */}
      <div style={s.inputBar}>
        <div style={s.inputWrap}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about this document…"
            disabled={loading}
            style={{ ...s.input, opacity: loading ? 0.5 : 1 }}
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            style={{
              ...s.sendBtn,
              background: input.trim() && !loading ? 'var(--accent)' : 'var(--border)',
              cursor: input.trim() && !loading ? 'pointer' : 'default',
            }}
            aria-label="Send"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 12V4M4 7l4-3 4 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <p style={s.inputHint}>Press Enter to send</p>
      </div>
    </div>
  )
}

const MAX_W = 720

const s = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    height: '100%',
    background: 'var(--bg)',
  },
  scroll: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  inner: {
    width: '100%',
    maxWidth: MAX_W,
    margin: '0 auto',
    padding: '32px 32px 16px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  empty: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 16,
    paddingBottom: 32,
  },
  emptyIcon: {
    width: 52,
    height: 52,
    background: 'var(--accent-light)',
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 26,
    fontWeight: 400,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  emptyHint: {
    fontSize: 13,
    color: 'var(--text-muted)',
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 999,
    color: 'var(--text)',
    fontSize: 13,
    fontWeight: 500,
    padding: '8px 16px',
    cursor: 'pointer',
    transition: 'border-color 0.15s, background 0.15s',
    boxShadow: 'var(--shadow-sm)',
  },
  inputBar: {
    padding: '16px 32px 20px',
    background: 'var(--surface)',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    alignItems: 'center',
  },
  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'var(--bg)',
    border: '1.5px solid var(--border)',
    borderRadius: 999,
    padding: '6px 6px 6px 20px',
    width: '100%',
    maxWidth: MAX_W,
    boxShadow: 'var(--shadow-sm)',
    transition: 'border-color 0.15s',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontSize: 14,
    color: 'var(--text)',
    fontFamily: 'var(--font-sans)',
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background 0.15s',
  },
  inputHint: {
    fontSize: 11,
    color: 'var(--text-faint)',
  },
}
