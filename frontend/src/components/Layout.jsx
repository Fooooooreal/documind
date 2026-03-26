export default function Layout({ children }) {
  return (
    <div style={s.root}>
      <header style={s.header}>
        <div style={s.logo}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <rect width="26" height="26" rx="7" fill="var(--accent)" />
            <path d="M7 8h8M7 12h10M7 16h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M17 15l2.5 2.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span style={s.wordmark}>DocuMind</span>
        </div>
      </header>
      <main style={s.main}>{children}</main>
    </div>
  )
}

const s = {
  root: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    background: 'var(--bg)',
  },
  header: {
    height: 56,
    padding: '0 28px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    background: 'var(--surface)',
    flexShrink: 0,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  wordmark: {
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    fontWeight: 600,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  main: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
  },
}
