/**
 * PlaygroundPage - SQL Playground with sql.js editor, results table, and preloaded database
 */
import { useState, useEffect, useCallback } from 'react';
import { initDatabase, executeQuery, resetDatabase, isDatabaseReady } from '../utils/sqlEngine';

const SAMPLE_QUERIES = [
    { label: 'Show all employees', query: 'SELECT * FROM employees;' },
    { label: 'Show all departments', query: 'SELECT * FROM departments;' },
    { label: 'Employee count by dept', query: "SELECT d.name, COUNT(e.id) AS count\nFROM employees e\nJOIN departments d ON e.department_id = d.id\nGROUP BY d.name\nORDER BY count DESC;" },
    { label: 'Top 5 salaries', query: 'SELECT first_name, last_name, salary\nFROM employees\nORDER BY salary DESC\nLIMIT 5;' },
    { label: 'Active projects with teams', query: "SELECT p.name AS project, p.status,\n  GROUP_CONCAT(e.first_name) AS team\nFROM projects p\nJOIN employee_projects ep ON p.id = ep.project_id\nJOIN employees e ON ep.employee_id = e.id\nGROUP BY p.id;" },
];

export default function PlaygroundPage() {
    const [sql, setSql] = useState('SELECT * FROM employees LIMIT 10;');
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [dbReady, setDbReady] = useState(false);

    // Initialize database
    useEffect(() => {
        async function init() {
            try {
                await initDatabase();
                setDbReady(true);
            } catch (err) {
                setError('Failed to initialize database: ' + err.message);
            } finally {
                setLoading(false);
            }
        }
        if (!isDatabaseReady()) {
            init();
        } else {
            setDbReady(true);
            setLoading(false);
        }
    }, []);

    // Run query
    const runQuery = useCallback(() => {
        if (!sql.trim()) return;
        setError(null);
        setResult(null);

        const res = executeQuery(sql);
        if (res.error) {
            setError(res.error);
        } else {
            setResult(res);
        }
    }, [sql]);

    // Reset database
    const handleReset = useCallback(async () => {
        setLoading(true);
        setError(null);
        setResult(null);
        try {
            await resetDatabase();
            setDbReady(true);
            setSql('SELECT * FROM employees LIMIT 10;');
        } catch (err) {
            setError('Failed to reset database: ' + err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Handle Ctrl+Enter to run query
    const handleKeyDown = useCallback((e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            runQuery();
        }
    }, [runQuery]);

    return (
        <div className="animate-fadeInUp">
            <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
                    ⚡ SQL <span className="gradient-text">Playground</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Write and execute SQL queries against a pre-loaded SQLite database. Press <code>Ctrl+Enter</code> to run.
                </p>
            </div>

            {/* Database Info */}
            <div
                style={{
                    display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center',
                }}
            >
                <span
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        padding: '4px 12px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600,
                        background: dbReady ? 'rgba(16, 185, 129, 0.12)' : 'rgba(244, 63, 94, 0.12)',
                        color: dbReady ? '#10b981' : '#f43f5e',
                    }}
                >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
                    {dbReady ? 'Database Ready' : loading ? 'Loading...' : 'Error'}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Tables: employees, departments, projects, employee_projects
                </span>
            </div>

            {/* Sample Queries */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', flexWrap: 'wrap' }}>
                {SAMPLE_QUERIES.map((sq, i) => (
                    <button
                        key={i}
                        onClick={() => setSql(sq.query)}
                        className="btn-secondary"
                        style={{ fontSize: '0.75rem', padding: '5px 12px' }}
                    >
                        {sq.label}
                    </button>
                ))}
            </div>

            {/* SQL Editor */}
            <textarea
                className="sql-editor"
                value={sql}
                onChange={(e) => setSql(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write your SQL query here..."
                rows={8}
                id="sql-editor"
                spellCheck={false}
            />

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px', marginBottom: '20px' }}>
                <button onClick={runQuery} className="btn-primary" disabled={!dbReady || loading} id="run-query-btn">
                    <span>▶ Run Query</span>
                </button>
                <button onClick={handleReset} className="btn-secondary" disabled={loading} id="reset-db-btn">
                    🔄 Reset Database
                </button>
            </div>

            {/* Error */}
            {error && (
                <div
                    style={{
                        padding: '14px 18px', borderRadius: 'var(--radius-md)',
                        background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.2)',
                        color: '#f87171', fontSize: '0.85rem', marginBottom: '16px',
                        fontFamily: 'var(--font-mono)',
                    }}
                >
                    ❌ {error}
                </div>
            )}

            {/* Result Message (for INSERT/UPDATE/DELETE) */}
            {result && result.message && (
                <div
                    style={{
                        padding: '14px 18px', borderRadius: 'var(--radius-md)',
                        background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
                        color: '#34d399', fontSize: '0.85rem', marginBottom: '16px',
                    }}
                >
                    ✅ {result.message}
                </div>
            )}

            {/* Result Table */}
            {result && result.columns && result.columns.length > 0 && (
                <div
                    style={{
                        border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                    }}
                >
                    <div
                        style={{
                            display: 'flex', justifyContent: 'space-between', padding: '10px 16px',
                            background: 'var(--bg-card)', borderBottom: '1px solid var(--border-color)',
                        }}
                    >
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            📊 Results: {result.values.length} row{result.values.length !== 1 ? 's' : ''}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {result.columns.length} column{result.columns.length !== 1 ? 's' : ''}
                        </span>
                    </div>
                    <div style={{ overflowX: 'auto', maxHeight: '400px', overflowY: 'auto' }}>
                        <table className="result-table">
                            <thead>
                                <tr>
                                    {result.columns.map((col, i) => (
                                        <th key={i}>{col}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {result.values.map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j}>{cell === null ? <em style={{ color: 'var(--text-muted)' }}>NULL</em> : String(cell)}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
