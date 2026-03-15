import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, axios } from '../context/AuthContext'

export default function Progress() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(null)

  useEffect(() => {
    axios.get('/progress')
      .then(r => setProgress(r.data))
      .catch(e => { if (e.response?.status === 401) { logout(); navigate('/login') } })
  }, [logout, navigate])

  const pct = progress?.percent || 0

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>ReviewAnnotator</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.username}>{user?.username}</span>
          <button style={styles.navBtn} onClick={() => navigate('/annotate')}>← Annotate</button>
          <button style={{ ...styles.navBtn, color: 'var(--red)', borderColor: 'rgba(248,113,113,0.3)' }} onClick={() => { logout(); navigate('/login') }}>Logout</button>
        </div>
      </header>

      <div style={styles.content} className="fade-up">
        <h1 style={styles.title}>Your Progress</h1>
        {!progress ? (
          <p style={{ color: 'var(--muted)' }}>Loading…</p>
        ) : (
          <>
            {/* Big circle */}
            <div style={styles.circleWrap}>
              <svg width="180" height="180" viewBox="0 0 180 180">
                <circle cx="90" cy="90" r="78" fill="none" stroke="var(--bg3)" strokeWidth="12" />
                <circle
                  cx="90" cy="90" r="78" fill="none"
                  stroke="url(#grad)" strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 78}`}
                  strokeDashoffset={`${2 * Math.PI * 78 * (1 - pct / 100)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 90 90)"
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={styles.circleInner}>
                <span style={styles.pctNum}>{pct}%</span>
                <span style={styles.pctLabel}>done</span>
              </div>
            </div>

            <div style={styles.statsRow}>
              <div style={styles.stat}>
                <span style={{ ...styles.statNum, color: 'var(--green)' }}>{progress.done}</span>
                <span style={styles.statLabel}>Annotated</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.stat}>
                <span style={{ ...styles.statNum, color: progress.remaining > 0 ? 'var(--yellow)' : 'var(--green)' }}>{progress.remaining}</span>
                <span style={styles.statLabel}>Remaining</span>
              </div>
              <div style={styles.statDivider} />
              <div style={styles.stat}>
                <span style={styles.statNum}>{progress.total}</span>
                <span style={styles.statLabel}>Total Reviews</span>
              </div>
            </div>

            {progress.remaining > 0 ? (
              <button style={styles.primaryBtn} onClick={() => navigate('/annotate')}>
                Continue Annotating →
              </button>
            ) : (
              <div style={styles.doneMsg}>🎉 All reviews annotated. Thank you!</div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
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
    borderRadius: 6, padding: '6px 12px', fontSize: 12,
  },
  content: {
    maxWidth: 480, margin: '60px auto', padding: '0 24px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32,
  },
  title: { fontFamily: 'var(--font-head)', fontSize: 32, fontWeight: 800, textAlign: 'center' },
  circleWrap: { position: 'relative', width: 180, height: 180 },
  circleInner: {
    position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
  },
  pctNum: { fontFamily: 'var(--font-head)', fontSize: 36, fontWeight: 800, color: 'var(--accent2)' },
  pctLabel: { fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' },
  statsRow: {
    display: 'flex', alignItems: 'center', gap: 0,
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12,
    padding: '20px 32px', width: '100%', justifyContent: 'space-around',
  },
  stat: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  statNum: { fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800 },
  statLabel: { fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' },
  statDivider: { width: 1, height: 40, background: 'var(--border)' },
  primaryBtn: {
    background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: '#fff', border: 'none', borderRadius: 10,
    padding: '14px 40px', fontSize: 15, fontWeight: 600, fontFamily: 'var(--font-head)',
    boxShadow: '0 4px 16px rgba(37,99,235,0.3)', transition: 'all 0.2s',
  },
  doneMsg: {
    background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.3)',
    borderRadius: 10, padding: '16px 24px', color: 'var(--green)', fontSize: 15, textAlign: 'center',
  },
}
