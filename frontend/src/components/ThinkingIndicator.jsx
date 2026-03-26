export default function ThinkingIndicator() {
  return (
    <div style={s.row}>
      <div style={s.avatar}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect width="14" height="14" rx="4" fill="var(--accent)" />
          <path d="M3 5h5M3 7.5h7M3 10h4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      <div style={s.bubble}>
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.35; transform: scale(0.82); }
            50%       { opacity: 1;    transform: scale(1);    }
          }
        `}</style>
        <div style={s.dots}>
          <div style={{ ...s.dot, animationDelay: '0ms' }} />
          <div style={{ ...s.dot, animationDelay: '160ms' }} />
          <div style={{ ...s.dot, animationDelay: '320ms' }} />
        </div>
      </div>
    </div>
  )
}

const s = {
  row: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 12,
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
  },
  bubble: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '4px 18px 18px 18px',
    padding: '14px 18px',
    boxShadow: 'var(--shadow-sm)',
  },
  dots: {
    display: 'flex',
    gap: 5,
    alignItems: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: 'var(--accent)',
    animation: 'pulse 1.2s ease-in-out infinite',
  },
}
