import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { setApiUrl, getApiUrl } = useAuth()
  const [showSettings, setShowSettings] = useState(false)
  const [apiUrl, setApiUrlState] = useState(getApiUrl())

  const handleSubmit = async () => {
    if (!username || !password) { setError('Fill in both fields'); return }
    setLoading(true); setError('')
    try {
      const data = await login(username, password)
      navigate(data.is_admin ? '/admin' : '/guidelines')
    } catch (e) {
      setError(e.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleSubmit() }

  const handleSaveSettings = () => {
    let url = apiUrl.trim()
    if (url.endsWith('/')) url = url.slice(0, -1)
    setApiUrl(url)
    setShowSettings(false)
  }

  return (
    <div style={styles.page}>
      <div style={styles.card} className="fade-up">
        <div style={styles.logoRow}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>ReviewAnnotator</span>
          <button style={styles.settingsBtn} onClick={() => setShowSettings(true)} title="Server Settings">
            ⚙️
          </button>
        </div>
        <h1 style={styles.title}>Annotation Portal</h1>
        <p style={styles.subtitle}>Sign in to start labelling course reviews</p>

        <div style={styles.field}>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            value={username}
            onChange={e => setUsername(e.target.value)}
            onKeyDown={handleKey}
            placeholder="your username"
            autoFocus
            id="login-username"
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={handleKey}
            placeholder="••••••••"
            id="login-password"
          />
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <button
          style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
          onClick={handleSubmit}
          disabled={loading}
          id="login-submit"
        >
          {loading ? 'Signing in…' : 'Sign In →'}
        </button>

        <div style={styles.infoBox}>
          <span style={styles.infoIcon}>ℹ</span>
          <span>10 aspect labels · 200 reviews · Select all that apply per review</span>
        </div>
      </div>

      {showSettings && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard} className="fade-up">
            <h2 style={styles.modalTitle}>Server Settings</h2>
            <p style={styles.modalSub}>Enter the Ngrok URL provided by the administrator.</p>
            
            <div style={styles.field}>
              <label style={styles.label}>Backend API URL</label>
              <input 
                style={styles.input}
                value={apiUrl}
                onChange={e => setApiUrlState(e.target.value)}
                placeholder="https://your-ngrok-url.app"
              />
            </div>

            <div style={styles.modalActions}>
              <button style={styles.secondaryBtn} onClick={() => setShowSettings(false)}>Cancel</button>
              <button style={{...styles.btn, marginTop: 0, width: 'auto', padding: '10px 20px'}} onClick={handleSaveSettings}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Background decoration */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: 'var(--bg)', position: 'relative', overflow: 'hidden',
  },
  blob1: {
    position: 'absolute', width: 400, height: 400, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)',
    top: '-100px', left: '-100px', pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute', width: 350, height: 350, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)',
    bottom: '-80px', right: '-80px', pointerEvents: 'none',
  },
  card: {
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16,
    padding: '48px 40px', width: '100%', maxWidth: 420, position: 'relative', zIndex: 1,
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 },
  logoDot: {
    width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)',
    boxShadow: '0 0 12px var(--accent)',
  },
  logoText: { fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, color: 'var(--accent2)' },
  title: { fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 6 },
  subtitle: { color: 'var(--muted)', fontSize: 14, marginBottom: 32 },
  field: { marginBottom: 20 },
  label: { display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' },
  input: {
    width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '12px 14px', color: 'var(--text)', fontSize: 15,
    fontFamily: 'var(--font-body)', outline: 'none', transition: 'border-color 0.2s',
  },
  error: {
    background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
    borderRadius: 8, padding: '10px 14px', color: 'var(--red)', fontSize: 13, marginBottom: 16,
  },
  btn: {
    width: '100%', background: 'var(--accent)', color: '#fff', border: 'none',
    borderRadius: 8, padding: '14px', fontSize: 15, fontWeight: 600,
    fontFamily: 'var(--font-head)', letterSpacing: '0.02em',
    transition: 'background 0.2s, transform 0.1s', marginTop: 8,
  },
  infoBox: {
    marginTop: 24, display: 'flex', alignItems: 'center', gap: 8,
    background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)',
    borderRadius: 8, padding: '10px 14px', fontSize: 12, color: 'var(--muted)',
  },
  infoIcon: { fontSize: 14, color: 'var(--accent)' },
  settingsBtn: {
    marginLeft: 'auto', background: 'transparent', border: 'none', fontSize: 18, 
    color: 'var(--muted)', transition: 'transform 0.2s', padding: 4,
  },
  modalOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10,
  },
  modalCard: {
    background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12,
    padding: '32px', width: '90%', maxWidth: 400, boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  modalTitle: { fontFamily: 'var(--font-head)', fontSize: 20, fontWeight: 700, marginBottom: 8 },
  modalSub: { color: 'var(--muted)', fontSize: 13, marginBottom: 24 },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 },
  secondaryBtn: {
    background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '10px 20px', fontSize: 14, fontWeight: 500,
    fontFamily: 'var(--font-body)', transition: 'background 0.2s',
  },
}
