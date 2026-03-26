import { useState } from 'react'
import Layout from './components/Layout'
import UploadZone from './components/UploadZone'
import ChatInterface from './components/ChatInterface'

export default function App() {
  const [documentId, setDocumentId] = useState(null)
  const [documentName, setDocumentName] = useState(null)

  const handleUploadComplete = ({ documentId, filename }) => {
    setDocumentId(documentId)
    setDocumentName(filename)
  }

  return (
    <Layout>
      {documentId === null
        ? <UploadView onUploadComplete={handleUploadComplete} />
        : <ChatView
            documentId={documentId}
            documentName={documentName}
            onReset={() => { setDocumentId(null); setDocumentName(null) }}
          />
      }
    </Layout>
  )
}

function UploadView({ onUploadComplete }) {
  return (
    <div style={u.page}>
      <div style={u.card}>
        {/* Header */}
        <div style={u.cardHeader}>
          <h1 style={u.headline}>
            Let me read it with you.
          </h1>
          <p style={u.sub}>
            Upload a document — contracts, research papers, reports — and ask anything.
            I'll answer with citations so you can verify exactly where it came from.
          </p>
        </div>

        {/* Upload zone */}
        <UploadZone onUploadComplete={onUploadComplete} />

        {/* Feature pills */}
        <div style={u.features}>
          {[
            { icon: '📄', label: 'PDF, DOCX, TXT' },
            { icon: '💬', label: 'Plain language answers' },
            { icon: '🔗', label: 'Source citations' },
          ].map(f => (
            <div key={f.label} style={u.feature}>
              <span>{f.icon}</span>
              <span style={u.featureLabel}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ChatView({ documentId, documentName, onReset }) {
  return (
    <div style={c.layout}>
      {/* Sidebar */}
      <aside style={c.sidebar}>
        <div style={c.sidebarInner}>
          {/* Doc info */}
          <div style={c.docCard}>
            <div style={c.docIcon}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 2h8l4 4v10a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M11 2v4h4" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="5" y1="9"  x2="13" y2="9"  stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="5" y1="12" x2="11" y2="12" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div style={c.docMeta}>
              <p style={c.docLabel}>Current document</p>
              <p style={c.docName}>{documentName}</p>
            </div>
          </div>

          <div style={c.divider} />

          <p style={c.hint}>
            Every answer includes source citations — click them to see the exact text I used.
          </p>
        </div>

        <button style={c.newBtn} onClick={onReset}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v6M4 4L7 1l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 9v3a1 1 0 001 1h8a1 1 0 001-1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Upload new document
        </button>
      </aside>

      {/* Main chat */}
      <div style={c.chatArea}>
        <ChatInterface documentId={documentId} />
      </div>
    </div>
  )
}

/* ── Upload view styles ── */
const u = {
  page: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    overflow: 'auto',
  },
  card: {
    background: 'var(--surface)',
    borderRadius: 20,
    boxShadow: 'var(--shadow-lg)',
    padding: '48px',
    width: '100%',
    maxWidth: 560,
    display: 'flex',
    flexDirection: 'column',
    gap: 32,
  },
  cardHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  headline: {
    fontFamily: 'var(--font-display)',
    fontStyle: 'italic',
    fontSize: 36,
    fontWeight: 400,
    color: 'var(--text)',
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
  },
  sub: {
    fontSize: 14,
    color: 'var(--text-muted)',
    lineHeight: 1.65,
    maxWidth: 440,
  },
  features: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: 999,
    padding: '5px 12px',
  },
  featureLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--text-muted)',
  },
}

/* ── Chat view styles ── */
const c = {
  layout: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
  },
  sidebar: {
    width: 264,
    flexShrink: 0,
    borderRight: '1px solid var(--border)',
    background: 'var(--surface)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 20px',
    overflow: 'hidden',
  },
  sidebarInner: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    overflow: 'hidden',
  },
  docCard: {
    display: 'flex',
    gap: 12,
    alignItems: 'flex-start',
    background: 'var(--accent-light)',
    border: '1px solid rgba(37,99,235,0.15)',
    borderRadius: 'var(--radius-sm)',
    padding: '12px 14px',
  },
  docIcon: {
    flexShrink: 0,
    marginTop: 1,
  },
  docMeta: {
    minWidth: 0,
  },
  docLabel: {
    fontSize: 11,
    fontWeight: 500,
    color: 'var(--accent)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  docName: {
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  divider: {
    height: 1,
    background: 'var(--border)',
  },
  hint: {
    fontSize: 12,
    color: 'var(--text-muted)',
    lineHeight: 1.7,
  },
  newBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xs)',
    color: 'var(--text-muted)',
    fontSize: 13,
    fontWeight: 500,
    padding: '9px 14px',
    cursor: 'pointer',
    transition: 'border-color 0.15s, color 0.15s, background 0.15s',
    marginTop: 'auto',
    width: '100%',
    justifyContent: 'center',
  },
  chatArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    minWidth: 0,
  },
}
