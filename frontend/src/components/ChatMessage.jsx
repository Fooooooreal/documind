import { useState, useEffect } from 'react'
import Citation from './Citation'

export default function ChatMessage({ message }) {
  const { role, content, citations } = message
  const isUser = role === 'user'
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div style={{
      ...s.row,
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(6px)',
      transition: 'opacity 0.22s ease, transform 0.22s ease',
      marginBottom: 12,
    }}>
      {!isUser && (
        <div style={s.avatar}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect width="14" height="14" rx="4" fill="var(--accent)" />
            <path d="M3 5h5M3 7.5h7M3 10h4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}

      <div style={{ maxWidth: '72%', minWidth: 0 }}>
        <div style={isUser ? s.userBubble : s.aiBubble}>
          <span style={s.text}>{parseCitations(content)}</span>
        </div>

        {!isUser && citations && citations.length > 0 && (
          <div style={s.citations}>
            {citations.map((c, i) => (
              <Citation key={c.chunk_id ?? i} citation={c} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function parseCitations(text) {
  if (!text) return text
  return text.split(/(\[\d+\])/).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/)
    if (m) return <sup key={i} style={s.badge}>{m[1]}</sup>
    return part
  })
}

const s = {
  row: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 8,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    background: 'var(--accent-light)',
    border: '1px solid rgba(37,99,235,0.15)',
    marginBottom: 2,
  },
  userBubble: {
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: '18px 18px 4px 18px',
    padding: '10px 16px',
    fontSize: 14,
    lineHeight: 1.6,
    wordBreak: 'break-word',
  },
  aiBubble: {
    background: 'var(--surface)',
    color: 'var(--text)',
    borderRadius: '4px 18px 18px 18px',
    padding: '12px 16px',
    fontSize: 14,
    lineHeight: 1.65,
    wordBreak: 'break-word',
    border: '1px solid var(--border)',
    boxShadow: 'var(--shadow-sm)',
  },
  text: {
    whiteSpace: 'pre-wrap',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 9,
    fontWeight: 700,
    background: 'rgba(37,99,235,0.12)',
    color: 'var(--accent-text)',
    borderRadius: 4,
    padding: '1px 4px',
    margin: '0 1px',
    verticalAlign: 'super',
    lineHeight: 1.3,
    cursor: 'default',
  },
  citations: {
    marginTop: 8,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
}
