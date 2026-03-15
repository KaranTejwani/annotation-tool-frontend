import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, axios } from '../context/AuthContext'

const LABELS = [
  'assessment', 'behaviour', 'content', 'experience', 'general',
  'knowledge', 'learning material', 'pace', 'relevancy', 'teaching skills'
]

const LABEL_COLORS = {
  'assessment': '#2563eb',
  'behaviour': '#f59e0b',
  'content': '#10b981',
  'experience': '#3b82f6',
  'general': '#8b5cf6',
  'knowledge': '#ec4899',
  'learning material': '#14b8a6',
  'pace': '#f97316',
  'relevancy': '#84cc16',
  'teaching skills': '#06b6d4',
}

const LABEL_ICONS = {
  'assessment': '📝',
  'behaviour': '🤝',
  'content': '📚',
  'experience': '⭐',
  'general': '💬',
  'knowledge': '🧠',
  'learning material': '📖',
  'pace': '⏱️',
  'relevancy': '🎯',
  'teaching skills': '👨‍🏫',
}

export default function Annotate() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [review, setReview] = useState(null)
  const [selected, setSelected] = useState(new Set())
  const [notes, setNotes] = useState('')
  const [progress, setProgress] = useState({ done: 0, total: 0, percent: 0 })
  const [status, setStatus] = useState('loading') // loading | ready | done | submitting
  const [feedback, setFeedback] = useState('')
  const [totalReviews, setTotalReviews] = useState(0)

  const fetchReview = useCallback(async () => {
    setStatus('loading')
    try {
      const [revRes, progRes] = await Promise.all([
        axios.get('/review'),
        axios.get('/progress')
      ])
      setProgress(progRes.data)

      if (revRes.data.done) {
        setStatus('done')
      } else {
        const r = revRes.data.review
        setReview(r)
        setTotalReviews(revRes.data.total_reviews)
        setSelected(new Set())  // Start fresh — no pre-selection
        setNotes('')
        setStatus('ready')
      }
    } catch (e) {
      if (e.response?.status === 401) { logout(); navigate('/login') }
      setStatus('ready')
    }
  }, [logout, navigate])

  useEffect(() => { fetchReview() }, [fetchReview])

  const toggle = (label) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })
  }

  const submit = async () => {
    if (selected.size === 0) { setFeedback('⚠ Select at least one aspect before submitting'); return }
    setStatus('submitting')
    try {
      await axios.post('/annotation', {
        review_id: review.id,
        labels: [...selected],
        notes,
      })
      setFeedback('')
      await fetchReview()
    } catch (e) {
      setFeedback(e.response?.data?.error || 'Submit failed')
      setStatus('ready')
    }
  }

  const clearAll = () => setSelected(new Set())
  const selectAll = () => setSelected(new Set(LABELS))

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>ReviewAnnotator</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.username}>{user?.username}</span>
          <button style={styles.navBtn} onClick={() => navigate('/progress')}>📊 Progress</button>
          <button style={{ ...styles.navBtn, ...styles.logoutBtn }} onClick={() => { logout(); navigate('/login') }}>Logout</button>
        </div>
      </header>

      {/* Progress bar */}
      <div style={styles.progressTrack}>
        <div style={{ ...styles.progressFill, width: `${progress.percent}%` }} />
      </div>
      <div style={styles.progressLabel}>
        <span style={styles.progressNum}>{progress.done}</span> / {progress.total} annotated &nbsp;·&nbsp;
        <span style={{ color: progress.percent === 100 ? 'var(--green)' : 'var(--accent2)' }}>
          {progress.percent}%
        </span> complete
      </div>

      {/* Main content */}
      {status === 'loading' && (
        <div style={styles.center}>
          <div style={styles.spinner} />
          <p style={{ color: 'var(--muted)', marginTop: 16 }}>Loading review…</p>
        </div>
      )}

      {status === 'done' && (
        <div style={styles.center} className="fade-up">
          <div style={styles.doneIcon}>🎉</div>
          <h2 style={styles.doneTitle}>All done!</h2>
          <p style={styles.doneSub}>You've annotated all {totalReviews || progress.total} reviews. Thank you!</p>
          <button style={styles.primaryBtn} onClick={() => navigate('/progress')}>View Progress</button>
        </div>
      )}

      {(status === 'ready' || status === 'submitting') && review && (
        <div style={styles.content} className="fade-up">

          {/* Review card */}
          <div style={styles.reviewCard}>
            <div style={styles.reviewMeta}>
              <span style={styles.reviewBadge}>Review #{review.review_number}</span>
              <span style={styles.reviewCounter}>
                {progress.done + 1} of {totalReviews || progress.total}
              </span>
            </div>
            <div style={styles.reviewHintRow}>
              <span style={styles.reviewHintIcon}>👇</span>
              <span style={styles.reviewHint}>Read the review below, then select all aspects that apply</span>
            </div>
            <div style={styles.reviewTextWrap}>
              <p style={styles.reviewText}>"{review.text}"</p>
            </div>
          </div>

          {/* Aspect selection */}
          <div style={styles.sectionLabel}>
            <span style={styles.sectionIcon}>🏷️</span>
            SELECT ASPECTS
            <span style={styles.sectionBadge}>{selected.size} selected</span>
          </div>

          <div style={styles.checkGrid}>
            {LABELS.map(label => {
              const checked = selected.has(label)
              const color = LABEL_COLORS[label]
              const icon = LABEL_ICONS[label]
              return (
                <button
                  key={label}
                  onClick={() => toggle(label)}
                  id={`aspect-${label.replace(/\s+/g, '-')}`}
                  style={{
                    ...styles.checkBtn,
                    background: checked ? `${color}18` : 'var(--bg2)',
                    border: `1.5px solid ${checked ? color : 'var(--border)'}`,
                    color: checked ? color : 'var(--muted)',
                    transform: checked ? 'scale(1.02)' : 'scale(1)',
                  }}
                >
                  <span style={styles.labelIcon}>{icon}</span>
                  <span style={{
                    ...styles.checkbox,
                    background: checked ? color : 'transparent',
                    borderColor: checked ? color : 'var(--border)',
                  }}>
                    {checked && <span style={styles.checkmark}>✓</span>}
                  </span>
                  <span style={styles.labelText}>{label}</span>
                </button>
              )
            })}
          </div>

          {/* Quick actions */}
          <div style={styles.quickRow}>
            <button style={styles.ghostBtn} onClick={clearAll}>✕ Clear all</button>
            <button style={styles.ghostBtn} onClick={selectAll}>✓ Select all</button>
          </div>

          {/* Notes */}
          <div style={styles.sectionLabel}>
            <span style={styles.sectionIcon}>📝</span>
            OPTIONAL NOTES
          </div>
          <textarea
            style={styles.notes}
            placeholder="Any additional observations about this review…"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={2}
            id="annotation-notes"
          />

          {feedback && <div style={styles.feedback}>{feedback}</div>}

          {/* Submit */}
          <button
            style={{ ...styles.primaryBtn, opacity: status === 'submitting' ? 0.7 : 1 }}
            onClick={submit}
            disabled={status === 'submitting'}
            id="submit-annotation"
          >
            {status === 'submitting' ? 'Saving…' : 'Submit & Next →'}
          </button>
        </div>
      )}
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 32px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)',
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: 8 },
  logoDot: { width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' },
  logoText: { fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 14, color: 'var(--accent2)' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 10 },
  username: { fontSize: 13, color: 'var(--accent2)', fontFamily: 'var(--font-mono)', fontWeight: 500 },
  navBtn: {
    background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
    borderRadius: 6, padding: '6px 12px', fontSize: 12, transition: 'all 0.2s',
  },
  logoutBtn: { color: 'var(--red)', borderColor: 'rgba(248,113,113,0.3)' },
  progressTrack: { height: 3, background: 'var(--bg3)', width: '100%' },
  progressFill: { height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--accent2))', transition: 'width 0.6s ease' },
  progressLabel: { textAlign: 'center', fontSize: 12, color: 'var(--muted)', padding: '8px', fontFamily: 'var(--font-mono)' },
  progressNum: { color: 'var(--accent2)', fontWeight: 600 },
  center: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 },
  spinner: {
    width: 36, height: 36, border: '3px solid var(--border)', borderTopColor: 'var(--accent)',
    borderRadius: '50%', animation: 'spin 0.8s linear infinite',
  },
  doneIcon: { fontSize: 56, marginBottom: 8 },
  doneTitle: { fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800 },
  doneSub: { color: 'var(--muted)', fontSize: 15, marginBottom: 8, textAlign: 'center' },
  content: { maxWidth: 740, margin: '24px auto', padding: '0 24px', width: '100%' },
  reviewCard: {
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
    padding: '24px 28px', marginBottom: 24,
    boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
  },
  reviewMeta: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  reviewBadge: {
    background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.3)', borderRadius: 6,
    padding: '4px 12px', fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent2)', fontWeight: 600,
  },
  reviewCounter: {
    fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--muted)',
    background: 'var(--bg3)', borderRadius: 6, padding: '4px 10px',
  },
  reviewHintRow: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 },
  reviewHintIcon: { fontSize: 14 },
  reviewHint: { fontSize: 12, color: 'var(--muted)' },
  reviewTextWrap: {
    background: 'var(--bg3)', borderRadius: 10, padding: '20px 24px',
    borderLeft: '4px solid var(--accent)',
  },
  reviewText: {
    fontSize: 15, lineHeight: 1.8, color: 'var(--text)',
    fontStyle: 'italic',
  },
  sectionLabel: {
    display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
    fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase',
    letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
  },
  sectionIcon: { fontSize: 14 },
  sectionBadge: {
    marginLeft: 'auto', background: 'rgba(37,99,235,0.12)',
    border: '1px solid rgba(37,99,235,0.25)', borderRadius: 12,
    padding: '2px 10px', fontSize: 11, color: 'var(--accent2)',
  },
  checkGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 10, marginBottom: 14,
  },
  checkBtn: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px',
    borderRadius: 10, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-body)',
    fontWeight: 500, transition: 'all 0.2s ease', textAlign: 'left',
  },
  labelIcon: { fontSize: 16, flexShrink: 0 },
  checkbox: {
    width: 18, height: 18, borderRadius: 4, border: '1.5px solid',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, transition: 'all 0.15s',
  },
  checkmark: { fontSize: 11, color: '#fff', fontWeight: 700 },
  labelText: { textTransform: 'capitalize' },
  quickRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 },
  ghostBtn: {
    background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
    borderRadius: 6, padding: '6px 14px', fontSize: 12, transition: 'all 0.2s',
  },
  notes: {
    width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)',
    borderRadius: 10, padding: '12px 14px', color: 'var(--text)', fontSize: 14,
    fontFamily: 'var(--font-body)', resize: 'vertical', outline: 'none', marginBottom: 16,
  },
  feedback: {
    background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
    borderRadius: 8, padding: '10px 14px', color: 'var(--red)', fontSize: 13, marginBottom: 12,
  },
  primaryBtn: {
    width: '100%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: '#fff', border: 'none',
    borderRadius: 10, padding: '16px', fontSize: 15, fontWeight: 600,
    fontFamily: 'var(--font-head)', letterSpacing: '0.02em', marginBottom: 40,
    transition: 'all 0.2s ease', boxShadow: '0 4px 16px rgba(37,99,235,0.3)',
  },
}
