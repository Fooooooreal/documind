import { useState } from 'react'

export default function Citation({ citation, index }) {
  const [expanded, setExpanded] = useState(false)
  const { text, location } = citation

  return (
    <div style={s.wrap} onClick={() => setExpanded(v => !v)}>
      <div style={s.header}>
        <div style={s.left}>
          <span style={s.num}>{index}</span>
          <span style={s.label}>Source</span>
          {location && <span style={s.loc}>{location}</span>}
        </div>
        <svg
          width="14" height="14" viewBox="0 0 14 14" fill="none"
          style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.18s ease', flexShrink: 0 }}
        >
          <path d="M3 5l4 4 4-4" stroke="var(--text-faint)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {expanded && (
        <div style={s.body}>
          <p style={s.text}>{text}</p>
        </div>
      )}
    </div>
  )
}

const s = {
  wrap: {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xs)',
    cursor: 'pointer',
    userSelect: 'none',
    overflow: 'hidden',
    transition: 'background 0.15s',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 12px',
    gap: 8,
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    minWidth: 0,
  },
  num: {
    width: 18,
    height: 18,
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: 999,
    fontSize: 10,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-muted)',
    flexShrink: 0,
  },
  loc: {
    fontSize: 11,
    color: 'var(--text-faint)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  body: {
    borderTop: '1px solid var(--border)',
    padding: '10px 12px',
  },
  text: {
    fontSize: 12,
    lineHeight: 1.65,
    color: 'var(--text-muted)',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  },
}
