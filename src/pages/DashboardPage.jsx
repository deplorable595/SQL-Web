/**
 * DashboardPage - Progress tracking dashboard showing topics completed, quiz scores, and overall stats
 */
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allTopics, getTopicsByLevel } from '../data/topics';

const levelConfig = {
    beginner: { label: 'Beginner', color: '#10b981', icon: '🌱' },
    intermediate: { label: 'Intermediate', color: '#3b82f6', icon: '🔥' },
    advanced: { label: 'Advanced', color: '#8b5cf6', icon: '🚀' },
};

export default function DashboardPage() {
    const { completedTopics, bookmarks, quizScores, progress } = useApp();

    return (
        <div className="animate-fadeInUp">
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
                    📊 Progress <span className="gradient-text">Dashboard</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Track your learning journey, completed topics, and quiz performance.
                </p>
            </div>

            {/* Overall Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                <StatCard label="Topics Completed" value={`${progress.totalDone}/${progress.totalTopics}`} icon="📚" color="#3b82f6" />
                <StatCard label="Overall Progress" value={`${progress.overall}%`} icon="📈" color="#10b981" />
                <StatCard
                    label="Quiz Attempts"
                    value={Object.values(quizScores).reduce((sum, arr) => sum + arr.length, 0)}
                    icon="🧠"
                    color="#8b5cf6"
                />
                <StatCard label="Bookmarks" value={bookmarks.length} icon="⭐" color="#f59e0b" />
            </div>

            {/* Overall Progress Bar */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '24px',
                }}
            >
                <h2 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Overall Completion</h2>
                <div className="progress-bar" style={{ height: '14px', marginBottom: '12px' }}>
                    <div
                        className="progress-fill"
                        style={{ width: `${progress.overall}%`, background: 'var(--gradient-primary)' }}
                    />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {progress.totalDone} of {progress.totalTopics} topics
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                        {progress.overall}%
                    </span>
                </div>
            </section>

            {/* Per-Level Progress */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                {Object.entries(levelConfig).map(([level, config]) => {
                    const lp = progress.levels[level];
                    const pct = lp.total > 0 ? Math.round((lp.done / lp.total) * 100) : 0;
                    const topics = getTopicsByLevel(level);

                    return (
                        <div
                            key={level}
                            style={{
                                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-lg)', padding: '20px',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                <span style={{ fontSize: '1.3rem' }}>{config.icon}</span>
                                <div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{config.label}</h3>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        {lp.done}/{lp.total} completed
                                    </span>
                                </div>
                                <span style={{ marginLeft: 'auto', fontSize: '1.1rem', fontWeight: 700, color: config.color }}>
                                    {pct}%
                                </span>
                            </div>
                            <div className="progress-bar" style={{ marginBottom: '12px' }}>
                                <div className="progress-fill" style={{ width: `${pct}%`, background: config.color }} />
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                {topics.map((t) => {
                                    const done = completedTopics.includes(t.id);
                                    return (
                                        <Link
                                            key={t.id}
                                            to={`/topic/${t.id}`}
                                            title={t.title}
                                            style={{
                                                width: '24px', height: '24px', borderRadius: '4px',
                                                background: done ? config.color : 'var(--bg-surface)',
                                                border: done ? 'none' : '1px solid var(--border-color)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '0.6rem', color: done ? '#fff' : 'var(--text-muted)',
                                                textDecoration: 'none', transition: 'all 0.2s ease',
                                            }}
                                        >
                                            {done ? '✓' : t.order}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Quiz Scores */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '24px',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ fontSize: '1.1rem' }}>🧠 Quiz Performance</h2>
                    <Link to="/quiz" style={{ fontSize: '0.8rem', color: 'var(--accent-blue)' }}>Take a Quiz →</Link>
                </div>
                {Object.keys(quizScores).length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No quizzes taken yet. <Link to="/quiz" style={{ color: 'var(--accent-blue)' }}>Start here!</Link>
                    </p>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                        {Object.entries(quizScores).map(([level, scores]) => {
                            const config = levelConfig[level];
                            const best = scores.reduce((b, s) => (s.percentage > (b?.percentage || 0) ? s : b), null);
                            const avg = Math.round(scores.reduce((s, q) => s + q.percentage, 0) / scores.length);
                            return (
                                <div
                                    key={level}
                                    style={{
                                        padding: '16px', borderRadius: 'var(--radius-md)',
                                        background: 'var(--bg-surface)', border: '1px solid var(--border-color)',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                                        <span>{config?.icon}</span>
                                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{config?.label}</span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.8rem' }}>
                                        <div>
                                            <div style={{ color: 'var(--text-muted)' }}>Best Score</div>
                                            <div style={{ fontWeight: 700, color: config?.color, fontSize: '1rem' }}>
                                                {best ? `${best.percentage}%` : '—'}
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ color: 'var(--text-muted)' }}>Average</div>
                                            <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>
                                                {avg}%
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ color: 'var(--text-muted)' }}>Attempts</div>
                                            <div style={{ fontWeight: 600 }}>{scores.length}</div>
                                        </div>
                                        <div>
                                            <div style={{ color: 'var(--text-muted)' }}>Last Score</div>
                                            <div style={{ fontWeight: 600 }}>{scores[scores.length - 1]?.percentage}%</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Bookmarked Topics */}
            {bookmarks.length > 0 && (
                <section
                    style={{
                        background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-lg)', padding: '24px',
                    }}
                >
                    <h2 style={{ fontSize: '1.1rem', marginBottom: '14px' }}>⭐ Bookmarked Topics</h2>
                    <div style={{ display: 'grid', gap: '8px' }}>
                        {bookmarks.map((id) => {
                            const topic = allTopics.find((t) => t.id === id);
                            if (!topic) return null;
                            return (
                                <Link
                                    key={id}
                                    to={`/topic/${id}`}
                                    className="topic-card"
                                    style={{ textDecoration: 'none' }}
                                >
                                    <span className={`badge badge-${topic.level}`}>{topic.level}</span>
                                    <span style={{ fontSize: '0.88rem' }}>{topic.title}</span>
                                    {completedTopics.includes(id) && (
                                        <span style={{ marginLeft: 'auto', color: '#10b981', fontSize: '0.75rem', fontWeight: 600 }}>✓ Done</span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
}

/**
 * Stat card component
 */
function StatCard({ label, value, icon, color }) {
    return (
        <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{icon}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color, marginBottom: '4px' }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
        </div>
    );
}
