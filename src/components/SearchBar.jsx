/**
 * SearchBar - Search topics with instant results dropdown
 */
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTopics } from '../data/topics';

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const navigate = useNavigate();

    // Search on query change
    useEffect(() => {
        if (query.trim().length > 1) {
            const found = searchTopics(query).slice(0, 8);
            setResults(found);
            setOpen(found.length > 0);
        } else {
            setResults([]);
            setOpen(false);
        }
    }, [query]);

    // Close on outside click
    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleSelect = (topicId) => {
        navigate(`/topic/${topicId}`);
        setQuery('');
        setOpen(false);
    };

    const levelColors = {
        beginner: '#10b981',
        intermediate: '#3b82f6',
        advanced: '#8b5cf6',
    };

    return (
        <div ref={ref} style={{ position: 'relative', flex: 1, maxWidth: '450px' }}>
            <div style={{ position: 'relative' }}>
                <svg
                    width="16" height="16" fill="none" stroke="var(--text-muted)" strokeWidth="2" viewBox="0 0 24 24"
                    style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
                >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                    type="text"
                    placeholder="Search topics..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    id="search-topics"
                />
            </div>

            {open && (
                <div
                    style={{
                        position: 'absolute', top: '100%', left: 0, right: 0,
                        marginTop: '6px', background: 'var(--bg-card)',
                        border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-card)', zIndex: 100, overflow: 'hidden',
                        animation: 'fadeIn 0.15s ease-out',
                    }}
                >
                    {results.map((topic) => (
                        <button
                            key={topic.id}
                            onClick={() => handleSelect(topic.id)}
                            style={{
                                width: '100%', padding: '10px 14px', display: 'flex',
                                alignItems: 'center', gap: '10px', background: 'none',
                                border: 'none', borderBottom: '1px solid var(--border-color)',
                                cursor: 'pointer', color: 'var(--text-primary)',
                                fontSize: '0.85rem', textAlign: 'left', fontFamily: 'var(--font-sans)',
                                transition: 'background 0.15s ease',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
                            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                        >
                            <span
                                style={{
                                    width: '8px', height: '8px', borderRadius: '50%',
                                    background: levelColors[topic.level] || '#888', flexShrink: 0,
                                }}
                            />
                            <span style={{ flex: 1 }}>{topic.title}</span>
                            <span className={`badge badge-${topic.level}`}>{topic.level}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
