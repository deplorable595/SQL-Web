/**
 * Layout - Main layout wrapper with sidebar and content area
 */
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import SearchBar from './SearchBar';
import { useApp } from '../context/AppContext';

export default function Layout() {
    const { setSidebarOpen } = useApp();

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                {/* Top bar */}
                <header
                    style={{
                        padding: '12px 24px',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        background: 'var(--bg-secondary)',
                        position: 'sticky',
                        top: 0,
                        zIndex: 30,
                    }}
                >
                    {/* Mobile menu button */}
                    <button
                        onClick={() => setSidebarOpen(true)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'none',
                        }}
                        className="mobile-menu-btn"
                        aria-label="Open menu"
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                    <SearchBar />
                </header>

                {/* Main content */}
                <main style={{ flex: 1, padding: '32px 24px', maxWidth: '900px', width: '100%', margin: '0 auto' }}>
                    <Outlet />
                </main>

                {/* Footer */}
                <footer style={{ padding: '20px 24px', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        SQL Mastery — Free &amp; open-source interactive SQL learning platform. All content runs client-side.
                    </p>
                </footer>
            </div>

            {/* Mobile styles */}
            <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          main { padding: 20px 16px !important; }
        }
      `}</style>
        </div>
    );
}
