/**
 * TopicPage - Individual topic page with full content, examples, and exercises
 */
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getTopicById, getNextTopic, getPrevTopic } from '../data/topics';

const levelColors = {
    beginner: '#10b981',
    intermediate: '#3b82f6',
    advanced: '#8b5cf6',
};

export default function TopicPage() {
    const { topicId } = useParams();
    const { completedTopics, bookmarks, toggleTopicComplete, toggleBookmark } = useApp();

    const topic = getTopicById(topicId);
    const nextTopic = getNextTopic(topicId);
    const prevTopic = getPrevTopic(topicId);

    if (!topic) {
        return (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Topic Not Found</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>The topic you&apos;re looking for doesn&apos;t exist.</p>
                <Link to="/" className="btn-primary"><span>Go Home</span></Link>
            </div>
        );
    }

    const isCompleted = completedTopics.includes(topic.id);
    const isBookmarked = bookmarks.includes(topic.id);

    return (
        <div className="animate-fadeInUp" key={topicId}>
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <span className={`badge badge-${topic.level}`}>{topic.level}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Lesson {topic.order} of {topic.level === 'beginner' ? 15 : 8}
                    </span>
                </div>
                <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
                    {topic.title}
                </h1>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => toggleTopicComplete(topic.id)}
                        className={isCompleted ? 'btn-success' : 'btn-secondary'}
                        id="mark-complete-btn"
                    >
                        {isCompleted ? '✓ Completed' : '○ Mark as Completed'}
                    </button>
                    <button
                        onClick={() => toggleBookmark(topic.id)}
                        className="btn-secondary"
                        id="bookmark-btn"
                        style={{ borderColor: isBookmarked ? 'var(--accent-amber)' : undefined, color: isBookmarked ? 'var(--accent-amber)' : undefined }}
                    >
                        {isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
                    </button>
                </div>
            </div>

            {/* Explanation */}
            <Section title="📖 Explanation">
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.93rem', whiteSpace: 'pre-wrap' }}>
                    {renderMarkdown(topic.explanation)}
                </div>
            </Section>

            {/* Syntax */}
            <Section title="📝 Syntax">
                <pre><code>{topic.syntax}</code></pre>
            </Section>

            {/* Example Query */}
            <Section title="💻 Example Query">
                <pre style={{ background: 'var(--bg-surface)', border: '1px solid rgba(59,130,246,0.2)' }}>
                    <code>{topic.exampleQuery}</code>
                </pre>
            </Section>

            {/* Example Output */}
            {topic.exampleTable && (
                <Section title="📊 Example Output">
                    <div style={{ overflowX: 'auto' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                            Table: <strong style={{ color: 'var(--accent-cyan)' }}>{topic.exampleTable.name}</strong>
                        </p>
                        <table className="result-table">
                            <thead>
                                <tr>
                                    {topic.exampleTable.columns.map((col, i) => (
                                        <th key={i}>{col}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {topic.exampleTable.rows.map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j}>{String(cell)}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>
            )}

            {/* Common Mistakes */}
            <Section title="⚠️ Common Mistakes">
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {topic.commonMistakes.map((m, i) => (
                        <li key={i} style={{ marginBottom: '8px', lineHeight: 1.6 }}>
                            <span style={{ color: 'var(--accent-rose)' }}>✗</span> {m}
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Interview Questions */}
            <Section title="🎯 Interview Questions">
                <ol style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {topic.interviewQuestions.map((q, i) => (
                        <li key={i} style={{ marginBottom: '8px', lineHeight: 1.6 }}>{q}</li>
                    ))}
                </ol>
            </Section>

            {/* Practice Exercises */}
            <Section title="🏋️ Practice Exercises">
                <ol style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {topic.exercises.map((ex, i) => (
                        <li key={i} style={{ marginBottom: '8px', lineHeight: 1.6 }}>{ex}</li>
                    ))}
                </ol>
                <Link to="/playground" className="btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
                    <span>Try in Playground →</span>
                </Link>
            </Section>

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', gap: '12px', flexWrap: 'wrap' }}>
                {prevTopic ? (
                    <Link
                        to={`/topic/${prevTopic.id}`}
                        className="btn-secondary"
                        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                        ← {prevTopic.title}
                    </Link>
                ) : <div />}
                {nextTopic ? (
                    <Link
                        to={`/topic/${nextTopic.id}`}
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                        <span>{nextTopic.title} →</span>
                    </Link>
                ) : (
                    <Link to="/quiz" className="btn-primary">
                        <span>Take the Quiz →</span>
                    </Link>
                )}
            </div>
        </div>
    );
}

/**
 * Section wrapper component
 */
function Section({ title, children }) {
    return (
        <section
            style={{
                marginBottom: '28px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
            }}
        >
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
                {title}
            </h2>
            {children}
        </section>
    );
}

/**
 * Simple markdown-like rendering for bold and code
 */
function renderMarkdown(text) {
    if (!text) return text;
    // Split by lines and render
    return text.split('\n').map((line, i) => {
        // Bold
        let rendered = line.replace(/\*\*(.*?)\*\*/g, '⟦BOLD⟧$1⟦/BOLD⟧');
        // inline code
        rendered = rendered.replace(/`(.*?)`/g, '⟦CODE⟧$1⟦/CODE⟧');

        const parts = rendered.split(/⟦(BOLD|\/BOLD|CODE|\/CODE)⟧/);
        const elements = [];
        let isBold = false;
        let isCode = false;
        let keyIdx = 0;

        parts.forEach((part) => {
            if (part === 'BOLD') { isBold = true; return; }
            if (part === '/BOLD') { isBold = false; return; }
            if (part === 'CODE') { isCode = true; return; }
            if (part === '/CODE') { isCode = false; return; }
            if (part) {
                if (isBold) {
                    elements.push(<strong key={keyIdx++} style={{ color: 'var(--text-primary)' }}>{part}</strong>);
                } else if (isCode) {
                    elements.push(<code key={keyIdx++}>{part}</code>);
                } else {
                    elements.push(<span key={keyIdx++}>{part}</span>);
                }
            }
        });

        // Check if line starts with - for list items
        const trimmed = line.trim();
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
            return (
                <div key={i} style={{ paddingLeft: '16px', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--accent-blue)', marginRight: '8px' }}>•</span>
                    {elements.length > 0 ? elements : line.substring(2)}
                </div>
            );
        }

        if (trimmed.startsWith('|')) {
            return null; // skip markdown tables in rendering
        }

        return (
            <span key={i}>
                {elements.length > 0 ? elements : line}
                {'\n'}
            </span>
        );
    });
}
