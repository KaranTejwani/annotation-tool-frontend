import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, axios } from '../context/AuthContext'

export default function Admin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    axios.get('/admin/stats')
      .then(r => setStats(r.data))
      .catch(e => { if (e.response?.status === 401) { logout(); navigate('/login') } })
  }, [logout, navigate])

  const exportCSV = async () => {
    setExporting(true)
    try {
      const res = await axios.get('/export', { responseType: 'blob' })
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url
      a.download = 'annotations_export.csv'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert('Export failed')
    } finally {
      setExporting(false)
    }
  }

  const numAnnotators = stats?.num_annotators || 1
  const overall = stats
    ? Math.round((stats.total_annotations / Math.max(stats.total_reviews * numAnnotators, 1)) * 100)
    : 0

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>ReviewAnnotator</span>
          <span style={styles.adminBadge}>Admin</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.username}>{user?.username}</span>
          <button style={{ ...styles.navBtn, color: 'var(--red)', borderColor: 'rgba(248,113,113,0.3)' }} onClick={() => { logout(); navigate('/login') }}>Logout</button>
        </div>
      </header>

      <div style={styles.content} className="fade-up">
        <div style={styles.titleRow}>
          <div>
            <h1 style={styles.title}>Admin Dashboard</h1>
            <p style={styles.titleSub}>Monitor annotator progress and export results</p>
          </div>
          <button
            style={{ ...styles.exportBtn, opacity: exporting ? 0.7 : 1 }}
            onClick={exportCSV}
            disabled={exporting}
            id="export-csv"
          >
            {exporting ? 'Exporting…' : '⬇ Export CSV'}
          </button>
        </div>

        {!stats ? (
          <p style={{ color: 'var(--muted)' }}>Loading…</p>
        ) : (
          <>
            {/* Summary cards */}
            <div style={styles.cardRow}>
              <div style={styles.card}>
                <span style={styles.cardIcon}>📄</span>
                <span style={styles.cardNum}>{stats.total_reviews}</span>
                <span style={styles.cardLabel}>Total Reviews</span>
              </div>
              <div style={styles.card}>
                <span style={styles.cardIcon}>✅</span>
                <span style={styles.cardNum}>{stats.total_annotations}</span>
                <span style={styles.cardLabel}>Total Annotations</span>
              </div>
              <div style={styles.card}>
                <span style={styles.cardIcon}>📊</span>
                <span style={{ ...styles.cardNum, color: overall === 100 ? 'var(--green)' : 'var(--accent2)' }}>{overall}%</span>
                <span style={styles.cardLabel}>Overall Coverage</span>
              </div>
              <div style={styles.card}>
                <span style={styles.cardIcon}>👥</span>
                <span style={styles.cardNum}>{numAnnotators}</span>
                <span style={styles.cardLabel}>Annotators</span>
              </div>
            </div>

            {/* Per-annotator table */}
            <div style={styles.tableWrap}>
              <h2 style={styles.tableTitle}>Annotator Progress</h2>
              <p style={styles.tableSub}>Each annotator annotates all {stats.total_reviews} reviews</p>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {['Annotator', 'Done', 'Remaining', 'Progress'].map(h => (
                      <th key={h} style={styles.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stats.annotators.map(ann => (
                    <tr key={ann.username} style={styles.tr}>
                      <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--accent2)', fontWeight: 600 }}>
                        {ann.username}
                      </td>
                      <td style={{ ...styles.td, color: 'var(--green)' }}>{ann.done}</td>
                      <td style={{ ...styles.td, color: ann.remaining > 0 ? 'var(--yellow)' : 'var(--green)' }}>
                        {ann.remaining}
                      </td>
                      <td style={styles.td}>
                        <div style={styles.barOuter}>
                          <div style={styles.barTrack}>
                            <div style={{ ...styles.barFill, width: `${ann.percent}%` }} />
                          </div>
                          <span style={styles.barPct}>
                            {ann.percent}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={styles.exportInfo}>
              <span style={styles.exportInfoIcon}>💡</span>
              <div>
                <strong>Export CSV</strong> includes: Review text, per-annotator label selections, majority vote labels,
                and per-label vote counts for inter-annotator agreement analysis.
              </div>
            </div>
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
  adminBadge: {
    background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.4)',
    color: 'var(--accent)', borderRadius: 4, padding: '2px 8px', fontSize: 11,
    fontFamily: 'var(--font-mono)', letterSpacing: '0.05em',
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: 10 },
  username: { fontSize: 13, color: 'var(--accent2)', fontFamily: 'var(--font-mono)', fontWeight: 500 },
  navBtn: {
    background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
    borderRadius: 6, padding: '6px 12px', fontSize: 12,
  },
  content: { maxWidth: 920, margin: '40px auto', padding: '0 24px' },
  titleRow: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 },
  title: { fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 },
  titleSub: { fontSize: 13, color: 'var(--muted)' },
  exportBtn: {
    background: 'var(--green)', color: '#0c0e14', border: 'none', borderRadius: 8,
    padding: '12px 20px', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-head)',
    boxShadow: '0 4px 12px rgba(52,211,153,0.25)', transition: 'all 0.2s', flexShrink: 0,
  },
  cardRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 },
  card: {
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
    padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
  },
  cardIcon: { fontSize: 24, marginBottom: 4 },
  cardNum: { fontFamily: 'var(--font-head)', fontSize: 30, fontWeight: 800 },
  cardLabel: { fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' },
  tableWrap: {
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
    padding: '24px', marginBottom: 20,
  },
  tableTitle: { fontFamily: 'var(--font-head)', fontSize: 16, fontWeight: 700, marginBottom: 4 },
  tableSub: { fontSize: 12, color: 'var(--muted)', marginBottom: 16 },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase',
    letterSpacing: '0.07em', padding: '8px 12px', borderBottom: '1px solid var(--border)',
  },
  tr: { borderBottom: '1px solid var(--border)' },
  td: { padding: '14px 12px', fontSize: 14 },
  barOuter: { display: 'flex', alignItems: 'center', gap: 10 },
  barTrack: { height: 8, background: 'var(--bg3)', borderRadius: 4, width: 120, overflow: 'hidden' },
  barFill: { height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--accent2))', borderRadius: 4, transition: 'width 0.6s ease' },
  barPct: { fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontWeight: 600, minWidth: 40 },
  exportInfo: {
    display: 'flex', gap: 12, alignItems: 'flex-start',
    background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)',
    borderRadius: 10, padding: '16px 20px', fontSize: 13, color: 'var(--muted)', lineHeight: 1.6,
  },
  exportInfoIcon: { fontSize: 18, flexShrink: 0, marginTop: 2 },
}
