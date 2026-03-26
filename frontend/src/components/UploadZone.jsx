import { useState, useRef, useCallback, useEffect } from 'react'
import useUpload from '../hooks/useUpload'

const ACCEPTED = '.pdf,.docx,.txt'
const MAX_SIZE = 20 * 1024 * 1024

export default function UploadZone({ onUploadComplete }) {
  const { state, upload, error } = useUpload()
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)
  const resultRef = useRef(null)

  const handleFile = useCallback(async (file) => {
    if (!file) return
    if (file.size > MAX_SIZE) { alert('File exceeds 20 MB limit.'); return }
    const ext = file.name.split('.').pop().toLowerCase()
    if (!['pdf', 'docx', 'txt'].includes(ext)) {
      alert('Unsupported file type. Please upload PDF, DOCX, or TXT.')
      return
    }
    const result = await upload(file)
    if (result) resultRef.current = result
  }, [upload])

  useEffect(() => {
    if (state === 'done' && resultRef.current) onUploadComplete(resultRef.current)
  }, [state, onUploadComplete])

  const onDrop = useCallback((e) => {
    e.preventDefault(); setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }, [handleFile])

  const onDragOver  = useCallback((e) => { e.preventDefault(); setDragging(true) }, [])
  const onDragLeave = useCallback((e) => { e.preventDefault(); setDragging(false) }, [])
  const onClick     = useCallback(() => { if (state !== 'uploading') inputRef.current?.click() }, [state])
  const onChange    = useCallback((e) => { handleFile(e.target.files?.[0]); e.target.value = '' }, [handleFile])

  const isUploading = state === 'uploading'

  return (
    <div
      style={{
        ...s.zone,
        borderColor: dragging ? 'var(--accent)' : 'var(--border)',
        background:  dragging ? 'var(--accent-light)' : 'var(--surface-2)',
        cursor: isUploading ? 'default' : 'pointer',
        transform: dragging ? 'scale(1.01)' : 'scale(1)',
      }}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={onClick}
    >
      <input ref={inputRef} type="file" accept={ACCEPTED} onChange={onChange} style={{ display: 'none' }} />

      {isUploading ? (
        <div style={s.loading}>
          <div style={s.spinner} />
          <p style={s.loadingText}>Reading your document…</p>
        </div>
      ) : (
        <>
          <div style={{ ...s.iconWrap, background: dragging ? 'var(--accent)' : 'var(--surface)' }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d="M11 14V4M7 8l4-4 4 4"
                stroke={dragging ? '#fff' : 'var(--accent)'}
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              />
              <path
                d="M3 16v1a2 2 0 002 2h12a2 2 0 002-2v-1"
                stroke={dragging ? '#fff' : 'var(--accent)'}
                strokeWidth="1.8" strokeLinecap="round"
              />
            </svg>
          </div>

          <div style={s.copy}>
            <p style={s.dropText}>
              {dragging ? 'Drop it here' : 'Drop your document here'}
            </p>
            <p style={s.browseText}>or <span style={s.browseLink}>click to browse</span></p>
          </div>

          <div style={s.formats}>
            {['PDF', 'DOCX', 'TXT'].map(f => (
              <span key={f} style={s.formatPill}>{f}</span>
            ))}
            <span style={s.maxSize}>up to 20 MB</span>
          </div>
        </>
      )}

      {state === 'error' && error && (
        <div style={s.error}>{error}</div>
      )}
    </div>
  )
}

const s = {
  zone: {
    width: '100%',
    borderRadius: 'var(--radius)',
    border: '2px dashed',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 32px',
    gap: 16,
    transition: 'all 0.18s ease',
    userSelect: 'none',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    transition: 'background 0.18s ease',
    border: '1px solid var(--border)',
  },
  copy: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  dropText: {
    fontSize: 15,
    fontWeight: 500,
    color: 'var(--text)',
  },
  browseText: {
    fontSize: 13,
    color: 'var(--text-muted)',
  },
  browseLink: {
    color: 'var(--accent)',
    fontWeight: 500,
  },
  formats: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  formatPill: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-muted)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 999,
    padding: '2px 8px',
    letterSpacing: '0.04em',
  },
  maxSize: {
    fontSize: 11,
    color: 'var(--text-faint)',
  },
  loading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
    padding: '8px 0',
  },
  spinner: {
    width: 32,
    height: 32,
    border: '2.5px solid var(--border)',
    borderTopColor: 'var(--accent)',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  loadingText: {
    fontSize: 14,
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  error: {
    fontSize: 13,
    color: 'var(--error)',
    background: 'var(--error-light)',
    borderRadius: 'var(--radius-xs)',
    padding: '8px 14px',
    width: '100%',
    textAlign: 'center',
  },
}
