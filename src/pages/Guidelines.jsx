import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const COURSE_ASPECTS = [
    {
        name: 'content',
        icon: '📚',
        color: '#10b981',
        description: 'Refers to the syllabus, topics covered, depth of material, and whether the course content is up-to-date.',
        example: 'the book is really outdated. i was learning very basic things which i already knew. such as what is a mouse?? this course did not increase my knowledge',
    },
    {
        name: 'pace',
        icon: '⏱️',
        color: '#f97316',
        description: 'Refers to the speed at which the course was delivered — too fast, too slow, or just right.',
        example: 'course was too long to cover in semester',
    },
    {
        name: 'relevancy',
        icon: '🎯',
        color: '#84cc16',
        description: 'Whether the course content is relevant to real-world applications, industry needs, or the student\'s field.',
        example: 'practical should be by our theory books. for example how to create network.',
    },
    {
        name: 'learning material',
        icon: '📖',
        color: '#14b8a6',
        description: 'Refers to textbooks, slides, handouts, videos, or any resources provided for the course.',
        example: 'good material',
    },
]

const TEACHER_ASPECTS = [
    {
        name: 'teaching skills',
        icon: '👨‍🏫',
        color: '#06b6d4',
        description: 'How well the teacher explains concepts, engages students, and delivers lectures.',
        example: 'way of teaching is good',
    },
    {
        name: 'behaviour',
        icon: '🤝',
        color: '#f59e0b',
        description: 'The teacher\'s attitude, demeanor, politeness, and how they treat students.',
        example: 'he is very polite and supportive to his students.',
    },
    {
        name: 'knowledge',
        icon: '🧠',
        color: '#ec4899',
        description: 'The teacher\'s command over the subject, expertise, and depth of understanding.',
        example: 'good grip on the course',
    },
    {
        name: 'assessment',
        icon: '📝',
        color: '#2563eb',
        description: 'Refers to exams, quizzes, grading policy, assignments, and evaluation methods.',
        example: 'please sir show leniency in grading.',
    },
    {
        name: 'experience',
        icon: '⭐',
        color: '#3b82f6',
        description: 'The overall experience with the teacher, including memorable qualities and interactions.',
        example: 'one of his best quality, he used uploaded videos of recorder lectures before on going class. he also posses a good sense of humor. he is a teacher, friend and best buddy.',
    },
]

const GENERAL_ASPECT = {
    name: 'general',
    icon: '💬',
    color: '#8b5cf6',
    description: 'A broad comment about the course or teacher that doesn\'t fit into a specific category. Can apply to both Course and Teacher.',
    example: 'best teacher with friendly nature and polite , talented and sincere',
}

export default function Guidelines() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [acknowledged, setAcknowledged] = useState(false)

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
                    <button style={{ ...styles.navBtn, color: 'var(--red)', borderColor: 'rgba(248,113,113,0.3)' }} onClick={() => { logout(); navigate('/login') }}>Logout</button>
                </div>
            </header>

            <div style={styles.content} className="fade-up">
                {/* Hero */}
                <div style={styles.hero}>
                    <span style={styles.heroIcon}>📋</span>
                    <h1 style={styles.heroTitle}>Annotation Guidelines</h1>
                    <p style={styles.heroSub}>
                        Please read these guidelines carefully before you start annotating.
                        Each review can belong to <strong>one or more</strong> aspects.
                    </p>
                </div>

                {/* Overview */}
                <div style={styles.overviewCard}>
                    <h2 style={styles.sectionTitle}>
                        <span style={styles.sectionIcon}>🔍</span> Overview
                    </h2>
                    <p style={styles.overviewText}>
                        You will read <strong>200 course reviews</strong> and for each review, select <strong>one or more aspects</strong> from a total of <strong>10 possible aspects</strong>.
                        These aspects are divided into two categories:
                    </p>
                    <div style={styles.catRow}>
                        <div style={styles.catCard}>
                            <span style={styles.catIcon}>🏫</span>
                            <span style={styles.catTitle}>Course Aspects</span>
                            <span style={styles.catCount}>5 aspects</span>
                            <span style={styles.catList}>content · pace · relevancy · learning material · general</span>
                        </div>
                        <div style={styles.catCard}>
                            <span style={styles.catIcon}>👨‍🏫</span>
                            <span style={styles.catTitle}>Teacher Aspects</span>
                            <span style={styles.catCount}>6 aspects</span>
                            <span style={styles.catList}>teaching skills · behaviour · knowledge · assessment · experience · general</span>
                        </div>
                    </div>
                    <div style={styles.noteBox}>
                        <span style={styles.noteIcon}>💡</span>
                        <span><strong>"general"</strong> is shared between both categories — it counts as one aspect (not two). Total unique aspects = <strong>10</strong>.</span>
                    </div>
                </div>

                {/* Course Aspects */}
                <div style={styles.aspectSection}>
                    <h2 style={styles.sectionTitle}>
                        <span style={styles.sectionIcon}>🏫</span> Course Aspects
                    </h2>
                    <p style={styles.sectionSub}>Aspects related to the course itself</p>
                    <div style={styles.aspectGrid}>
                        {COURSE_ASPECTS.map(a => (
                            <div key={a.name} style={styles.aspectCard}>
                                <div style={styles.aspectHeader}>
                                    <span style={styles.aspectIcon}>{a.icon}</span>
                                    <span style={{ ...styles.aspectName, color: a.color }}>{a.name}</span>
                                </div>
                                <p style={styles.aspectDesc}>{a.description}</p>
                                <div style={styles.exampleBox}>
                                    <span style={styles.exampleLabel}>Example:</span>
                                    <p style={styles.exampleText}>"{a.example}"</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Teacher Aspects */}
                <div style={styles.aspectSection}>
                    <h2 style={styles.sectionTitle}>
                        <span style={styles.sectionIcon}>👨‍🏫</span> Teacher Aspects
                    </h2>
                    <p style={styles.sectionSub}>Aspects related to the instructor/teacher</p>
                    <div style={styles.aspectGrid}>
                        {TEACHER_ASPECTS.map(a => (
                            <div key={a.name} style={styles.aspectCard}>
                                <div style={styles.aspectHeader}>
                                    <span style={styles.aspectIcon}>{a.icon}</span>
                                    <span style={{ ...styles.aspectName, color: a.color }}>{a.name}</span>
                                </div>
                                <p style={styles.aspectDesc}>{a.description}</p>
                                <div style={styles.exampleBox}>
                                    <span style={styles.exampleLabel}>Example:</span>
                                    <p style={styles.exampleText}>"{a.example}"</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Shared: General */}
                <div style={styles.aspectSection}>
                    <h2 style={styles.sectionTitle}>
                        <span style={styles.sectionIcon}>🔗</span> Shared Aspect (Course + Teacher)
                    </h2>
                    <div style={styles.aspectGrid}>
                        <div style={{ ...styles.aspectCard, borderColor: GENERAL_ASPECT.color + '40' }}>
                            <div style={styles.aspectHeader}>
                                <span style={styles.aspectIcon}>{GENERAL_ASPECT.icon}</span>
                                <span style={{ ...styles.aspectName, color: GENERAL_ASPECT.color }}>{GENERAL_ASPECT.name}</span>
                                <span style={styles.sharedBadge}>Shared</span>
                            </div>
                            <p style={styles.aspectDesc}>{GENERAL_ASPECT.description}</p>
                            <div style={styles.exampleBox}>
                                <span style={styles.exampleLabel}>Example:</span>
                                <p style={styles.exampleText}>"{GENERAL_ASPECT.example}"</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Key Reminders */}
                <div style={styles.remindersCard}>
                    <h2 style={styles.sectionTitle}>
                        <span style={styles.sectionIcon}>⚡</span> Key Reminders
                    </h2>
                    <ul style={styles.reminderList}>
                        <li style={styles.reminderItem}>
                            <span style={styles.reminderBullet}>✦</span>
                            A single review can have <strong>multiple aspects</strong> — select all that apply.
                        </li>
                        <li style={styles.reminderItem}>
                            <span style={styles.reminderBullet}>✦</span>
                            You must select <strong>at least one</strong> aspect for every review.
                        </li>
                        <li style={styles.reminderItem}>
                            <span style={styles.reminderBullet}>✦</span>
                            Read the full review carefully before selecting aspects.
                        </li>
                        <li style={styles.reminderItem}>
                            <span style={styles.reminderBullet}>✦</span>
                            Use the <strong>optional notes</strong> field if you're unsure or want to leave a comment.
                        </li>
                        <li style={styles.reminderItem}>
                            <span style={styles.reminderBullet}>✦</span>
                            There's no time limit — take your time for accuracy.
                        </li>
                    </ul>
                </div>

                {/* Acknowledgment + Start */}
                <div style={styles.startSection}>
                    <label style={styles.ackLabel}>
                        <input
                            type="checkbox"
                            checked={acknowledged}
                            onChange={e => setAcknowledged(e.target.checked)}
                            style={styles.ackCheckbox}
                            id="acknowledge-checkbox"
                        />
                        <span style={styles.ackText}>I have read and understood the annotation guidelines</span>
                    </label>
                    <button
                        style={{
                            ...styles.startBtn,
                            opacity: acknowledged ? 1 : 0.4,
                            cursor: acknowledged ? 'pointer' : 'not-allowed',
                        }}
                        disabled={!acknowledged}
                        onClick={() => navigate('/annotate')}
                        id="start-annotating"
                    >
                        Start Annotating →
                    </button>
                </div>
            </div>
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
        borderRadius: 6, padding: '6px 12px', fontSize: 12,
    },
    content: { maxWidth: 860, margin: '0 auto', padding: '32px 24px 60px', width: '100%' },

    // Hero
    hero: { textAlign: 'center', marginBottom: 36 },
    heroIcon: { fontSize: 48, display: 'block', marginBottom: 12 },
    heroTitle: { fontFamily: 'var(--font-head)', fontSize: 32, fontWeight: 800, marginBottom: 8 },
    heroSub: { color: 'var(--muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 540, margin: '0 auto' },

    // Overview
    overviewCard: {
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
        padding: '28px 28px 20px', marginBottom: 28,
    },
    sectionTitle: {
        fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, marginBottom: 12,
        display: 'flex', alignItems: 'center', gap: 8,
    },
    sectionIcon: { fontSize: 20 },
    overviewText: { color: 'var(--muted)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 },
    catRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 },
    catCard: {
        background: 'var(--bg3)', borderRadius: 12, padding: '20px 16px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center',
    },
    catIcon: { fontSize: 28 },
    catTitle: { fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15 },
    catCount: { fontSize: 12, color: 'var(--accent2)', fontFamily: 'var(--font-mono)', fontWeight: 600 },
    catList: { fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 },
    noteBox: {
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
        borderRadius: 8, padding: '12px 16px', fontSize: 13, color: 'var(--text)', lineHeight: 1.5,
    },
    noteIcon: { fontSize: 16, flexShrink: 0 },

    // Aspect sections
    aspectSection: { marginBottom: 28 },
    sectionSub: { color: 'var(--muted)', fontSize: 13, marginBottom: 16, marginTop: -4 },
    aspectGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 14 },
    aspectCard: {
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12,
        padding: '20px 22px',
    },
    aspectHeader: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 },
    aspectIcon: { fontSize: 20 },
    aspectName: { fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, textTransform: 'capitalize' },
    sharedBadge: {
        marginLeft: 'auto', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)',
        color: '#8b5cf6', borderRadius: 4, padding: '2px 8px', fontSize: 10,
        fontFamily: 'var(--font-mono)', letterSpacing: '0.05em', textTransform: 'uppercase',
    },
    aspectDesc: { color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, marginBottom: 12 },
    exampleBox: {
        background: 'var(--bg3)', borderRadius: 8, padding: '12px 14px',
        borderLeft: '3px solid var(--accent)',
    },
    exampleLabel: {
        fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent2)',
        textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 4,
    },
    exampleText: { fontSize: 13, color: 'var(--text)', fontStyle: 'italic', lineHeight: 1.6, margin: 0 },

    // Reminders
    remindersCard: {
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
        padding: '24px 28px', marginBottom: 28,
    },
    reminderList: { listStyle: 'none', padding: 0, margin: 0 },
    reminderItem: {
        display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0',
        fontSize: 14, color: 'var(--text)', lineHeight: 1.5,
    },
    reminderBullet: { color: 'var(--accent)', flexShrink: 0, marginTop: 2 },

    // Start
    startSection: {
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
        padding: '28px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
    },
    ackLabel: { display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' },
    ackCheckbox: { width: 20, height: 20, accentColor: 'var(--accent)', cursor: 'pointer' },
    ackText: { fontSize: 14, color: 'var(--text)' },
    startBtn: {
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: '#fff', border: 'none',
        borderRadius: 10, padding: '16px 48px', fontSize: 16, fontWeight: 700,
        fontFamily: 'var(--font-head)', letterSpacing: '0.02em',
        boxShadow: '0 4px 20px rgba(37,99,235,0.35)', transition: 'all 0.2s',
    },
}
