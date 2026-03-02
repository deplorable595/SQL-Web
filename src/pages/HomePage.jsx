/**
 * HomePage - Landing page with hero section, features, and getting started
 */
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allTopics } from '../data/topics';

const features = [
    {
        icon: '📚',
        title: '31 Comprehensive Lessons',
        desc: 'From SQL basics to advanced window functions, covering everything you need.',
        color: '#3b82f6',
    },
    {
        icon: '⚡',
        title: 'Live SQL Playground',
        desc: 'Write and execute real SQL queries right in your browser with sql.js.',
        color: '#10b981',
    },
    {
        icon: '🧠',
        title: 'Interactive Quizzes',
        desc: '30 questions across 3 levels to test and solidify your understanding.',
        color: '#8b5cf6',
    },
    {
        icon: '📊',
        title: 'Progress Tracking',
        desc: 'Mark topics complete, track your scores, and see your journey.',
        color: '#f59e0b',
    },
    {
        icon: '📋',
        title: 'SQL Cheatsheet',
        desc: 'Quick reference for all SQL commands, syntax, and common patterns.',
        color: '#06b6d4',
    },
    {
        icon: '🔒',
        title: '100% Client-Side',
        desc: 'No servers, no accounts, no tracking. Everything runs in your browser.',
        color: '#f43f5e',
    },
];

const levels = [
    { key: 'beginner', label: 'Beginner', color: '#10b981', gradient: 'linear-gradient(135deg, #10b981, #059669)', topics: 15 },
    { key: 'intermediate', label: 'Intermediate', color: '#3b82f6', gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)', topics: 8 },
    { key: 'advanced', label: 'Advanced', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', topics: 8 },
];

export default function HomePage() {
    const { progress } = useApp();

    return (
        <div className="animate-fadeInUp">
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '40px 0 50px' }}>
                <div
                    style={{
                        display: 'inline-block',
                        padding: '6px 18px',
                        borderRadius: '100px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--accent-blue)',
                        marginBottom: '20px',
                    }}
                >
                    ✨ 100% Free • No Backend • Client-Side Only
                </div>

                <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.15 }}>
                    Master <span className="gradient-text">SQL</span> From<br />
                    Zero to Hero
                </h1>

                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 32px', lineHeight: 1.7 }}>
                    Learn SQL interactively with 31 comprehensive lessons, a live SQL playground,
                    quizzes, and progress tracking. Everything runs in your browser.
                </p>

                <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/topic/what-is-sql" className="btn-primary" id="start-learning-btn">
                        <span>🚀 Start Learning</span>
                    </Link>
                    <Link to="/playground" className="btn-secondary" id="try-playground-btn">
                        ⚡ Try Playground
                    </Link>
                </div>

                {/* Progress indicator if user has started */}
                {progress.overall > 0 && (
                    <div style={{ marginTop: '30px', maxWidth: '400px', margin: '30px auto 0' }} className="animate-fadeIn">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Your Progress</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                                {progress.totalDone}/{progress.totalTopics} topics
                            </span>
                        </div>
                        <div className="progress-bar" style={{ height: '10px' }}>
                            <div className="progress-fill" style={{ width: `${progress.overall}%` }} />
                        </div>
                    </div>
                )}
            </section>

            {/* What is SQL */}
            <section className="glass-card" style={{ padding: '32px', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                    💡 What is <span className="gradient-text">SQL</span>?
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                    <strong>SQL (Structured Query Language)</strong> is the standard language for managing and manipulating
                    relational databases. It powers virtually every application — from social media and e-commerce to
                    banking and healthcare systems. Whether you&apos;re a developer, data analyst, or aspiring data scientist,
                    SQL is an essential skill.
                </p>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: '16px',
                        marginTop: '24px',
                    }}
                >
                    {['Create databases & tables', 'Query & analyze data', 'Insert, update & delete records', 'Join data from multiple tables'].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '10px',
                                padding: '12px 14px', borderRadius: 'var(--radius-sm)',
                                background: 'rgba(59, 130, 246, 0.06)',
                            }}
                        >
                            <span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>✓</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Learning Paths */}
            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', textAlign: 'center' }}>
                    📈 Learning Path
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                    {levels.map((level) => {
                        const lp = progress.levels[level.key];
                        const pct = lp.total > 0 ? Math.round((lp.done / lp.total) * 100) : 0;
                        const firstTopic = allTopics.find((t) => t.level === level.key);
                        return (
                            <Link
                                key={level.key}
                                to={firstTopic ? `/topic/${firstTopic.id}` : '/'}
                                className="glass-card"
                                style={{ padding: '24px', textDecoration: 'none', display: 'block' }}
                            >
                                <div
                                    style={{
                                        width: '48px', height: '48px', borderRadius: '12px',
                                        background: level.gradient, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.2rem', marginBottom: '14px',
                                    }}
                                >
                                    {level.key === 'beginner' ? '🌱' : level.key === 'intermediate' ? '🔥' : '🚀'}
                                </div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '6px', color: 'var(--text-primary)' }}>{level.label}</h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                                    {level.topics} topics • {lp.done} completed
                                </p>
                                <div className="progress-bar" style={{ height: '4px' }}>
                                    <div className="progress-fill" style={{ width: `${pct}%`, background: level.color }} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', textAlign: 'center' }}>
                    ✨ Platform Features
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                    {features.map((feat, i) => (
                        <div
                            key={i}
                            className="glass-card"
                            style={{ padding: '24px', animationDelay: `${i * 0.05}s` }}
                        >
                            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '12px' }}>{feat.icon}</span>
                            <h3 style={{ fontSize: '1rem', marginBottom: '8px', color: feat.color }}>{feat.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section style={{ textAlign: 'center', padding: '40px 0' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>
                    Ready to become a <span className="gradient-text-secondary">SQL Expert</span>?
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                    Start with the basics and work your way to mastery. No login required.
                </p>
                <Link to="/topic/what-is-sql" className="btn-primary" id="cta-start-btn">
                    <span>Begin Your Journey →</span>
                </Link>
            </section>
        </div>
    );
}
