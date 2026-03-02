/**
 * Sidebar - Navigation component with topic listing and mobile support
 */
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getTopicsByLevel } from '../data/topics';

// Icons as simple SVG components
const icons = {
    home: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
    ),
    book: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
        </svg>
    ),
    code: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
        </svg>
    ),
    quiz: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    ),
    chart: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
    ),
    file: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
    ),
    check: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    ),
    chevron: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9" />
        </svg>
    ),
    close: (
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
    ),
};

const levelConfig = {
    beginner: { label: 'Beginner', color: '#10b981', badge: 'badge-beginner' },
    intermediate: { label: 'Intermediate', color: '#3b82f6', badge: 'badge-intermediate' },
    advanced: { label: 'Advanced', color: '#8b5cf6', badge: 'badge-advanced' },
};

export default function Sidebar() {
    const { completedTopics, sidebarOpen, setSidebarOpen, progress } = useApp();
    const location = useLocation();

    const beginnerTopics = getTopicsByLevel('beginner');
    const intermediateTopics = getTopicsByLevel('intermediate');
    const advancedTopics = getTopicsByLevel('advanced');

    const closeSidebar = () => setSidebarOpen(false);

    const TopicList = ({ topics, level }) => {
        const config = levelConfig[level];
        const levelProgress = progress.levels[level];
        const pct = levelProgress.total > 0 ? Math.round((levelProgress.done / levelProgress.total) * 100) : 0;

        return (
            <div style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: config.color }}>
                        {config.label}
                    </span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{pct}%</span>
                </div>
                <div style={{ padding: '0 8px', marginBottom: '2px' }}>
                    <div className="progress-bar" style={{ height: '3px' }}>
                        <div className="progress-fill" style={{ width: `${pct}%`, background: config.color }} />
                    </div>
                </div>
                {topics.map((topic) => {
                    const done = completedTopics.includes(topic.id);
                    return (
                        <NavLink
                            key={topic.id}
                            to={`/topic/${topic.id}`}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                            onClick={closeSidebar}
                            style={{ fontSize: '0.82rem', padding: '7px 16px' }}
                        >
                            <span style={{
                                width: '18px', height: '18px', borderRadius: '4px',
                                border: done ? 'none' : '1.5px solid var(--border-color)',
                                background: done ? config.color : 'transparent',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0, transition: 'all 0.2s ease',
                            }}>
                                {done && <span style={{ color: '#fff' }}>{icons.check}</span>}
                            </span>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{topic.title}</span>
                        </NavLink>
                    );
                })}
            </div>
        );
    };

    return (
        <>
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={closeSidebar} style={{ display: 'none' }} />
            )}

            <aside
                id="sidebar"
                style={{
                    width: '280px',
                    minWidth: '280px',
                    height: '100vh',
                    position: 'sticky',
                    top: 0,
                    background: 'var(--bg-secondary)',
                    borderRight: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    zIndex: 50,
                    transition: 'transform 0.3s ease',
                }}
                className={sidebarOpen ? 'mobile-sidebar-open' : ''}
            >
                {/* Logo */}
                <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid var(--border-color)' }}>
                    <NavLink to="/" onClick={closeSidebar} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '10px',
                            background: 'var(--gradient-primary)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', fontWeight: 800,
                            fontSize: '1rem', color: '#fff',
                        }}>
                            S
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>SQL Mastery</div>
                            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '-2px' }}>Interactive Learning</div>
                        </div>
                    </NavLink>
                    {/* Mobile close button */}
                    <button
                        onClick={closeSidebar}
                        style={{
                            display: 'none', position: 'absolute', top: '16px', right: '12px',
                            background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer',
                        }}
                        className="mobile-close-btn"
                    >
                        {icons.close}
                    </button>
                </div>

                {/* Main Navigation */}
                <nav style={{ padding: '12px 8px 8px', flex: 1, overflowY: 'auto' }}>
                    <NavLink to="/" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        {icons.home} <span>Home</span>
                    </NavLink>
                    <NavLink to="/playground" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        {icons.code} <span>SQL Playground</span>
                    </NavLink>
                    <NavLink to="/quiz" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        {icons.quiz} <span>Quiz Section</span>
                    </NavLink>
                    <NavLink to="/cheatsheet" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        {icons.file} <span>Cheatsheet</span>
                    </NavLink>
                    <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        {icons.chart} <span>Progress Dashboard</span>
                    </NavLink>

                    <div style={{ height: '1px', background: 'var(--border-color)', margin: '12px 8px' }} />

                    {/* Topic Lists */}
                    <TopicList topics={beginnerTopics} level="beginner" />
                    <TopicList topics={intermediateTopics} level="intermediate" />
                    <TopicList topics={advancedTopics} level="advanced" />
                </nav>

                {/* Overall Progress */}
                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Overall Progress</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600 }}>{progress.overall}%</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress.overall}%` }} />
                    </div>
                </div>
            </aside>

            {/* Mobile-specific styles */}
            <style>{`
        @media (max-width: 768px) {
          #sidebar {
            position: fixed !important;
            left: 0;
            top: 0;
            transform: translateX(-100%);
            box-shadow: 4px 0 24px rgba(0,0,0,0.5);
          }
          #sidebar.mobile-sidebar-open {
            transform: translateX(0) !important;
          }
          .sidebar-overlay {
            display: block !important;
          }
          .mobile-close-btn {
            display: block !important;
          }
        }
      `}</style>
        </>
    );
}
