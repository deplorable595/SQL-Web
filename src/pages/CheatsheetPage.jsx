/**
 * CheatsheetPage - SQL quick reference with commands, syntax, join diagrams, and aggregates
 */

const commandSections = [
    {
        title: 'Data Definition (DDL)',
        commands: [
            { cmd: 'CREATE TABLE', syntax: 'CREATE TABLE name (col type, ...);', desc: 'Create a new table' },
            { cmd: 'ALTER TABLE', syntax: 'ALTER TABLE name ADD col type;', desc: 'Modify table structure' },
            { cmd: 'DROP TABLE', syntax: 'DROP TABLE IF EXISTS name;', desc: 'Delete a table' },
            { cmd: 'CREATE INDEX', syntax: 'CREATE INDEX idx ON table(col);', desc: 'Create an index' },
            { cmd: 'CREATE VIEW', syntax: 'CREATE VIEW name AS SELECT ...;', desc: 'Create a virtual table' },
        ],
    },
    {
        title: 'Data Manipulation (DML)',
        commands: [
            { cmd: 'SELECT', syntax: 'SELECT col1, col2 FROM table WHERE ...;', desc: 'Query data' },
            { cmd: 'INSERT', syntax: "INSERT INTO table (cols) VALUES (vals);", desc: 'Add new rows' },
            { cmd: 'UPDATE', syntax: 'UPDATE table SET col = val WHERE ...;', desc: 'Modify existing rows' },
            { cmd: 'DELETE', syntax: 'DELETE FROM table WHERE ...;', desc: 'Remove rows' },
        ],
    },
    {
        title: 'Filtering & Sorting',
        commands: [
            { cmd: 'WHERE', syntax: 'WHERE column = value', desc: 'Filter rows' },
            { cmd: 'AND / OR', syntax: 'WHERE a = 1 AND b = 2', desc: 'Combine conditions' },
            { cmd: 'IN', syntax: "WHERE col IN ('a', 'b', 'c')", desc: 'Match against a list' },
            { cmd: 'BETWEEN', syntax: 'WHERE col BETWEEN 1 AND 10', desc: 'Range filter' },
            { cmd: 'LIKE', syntax: "WHERE col LIKE 'A%'", desc: 'Pattern matching' },
            { cmd: 'IS NULL', syntax: 'WHERE col IS NULL', desc: 'Check for NULL' },
            { cmd: 'ORDER BY', syntax: 'ORDER BY col ASC|DESC', desc: 'Sort results' },
            { cmd: 'LIMIT', syntax: 'LIMIT n OFFSET m', desc: 'Limit result rows' },
            { cmd: 'DISTINCT', syntax: 'SELECT DISTINCT col FROM ...', desc: 'Unique values only' },
        ],
    },
    {
        title: 'Aggregation',
        commands: [
            { cmd: 'COUNT()', syntax: 'SELECT COUNT(*) FROM table', desc: 'Count rows' },
            { cmd: 'SUM()', syntax: 'SELECT SUM(col) FROM table', desc: 'Sum of values' },
            { cmd: 'AVG()', syntax: 'SELECT AVG(col) FROM table', desc: 'Average value' },
            { cmd: 'MIN()', syntax: 'SELECT MIN(col) FROM table', desc: 'Minimum value' },
            { cmd: 'MAX()', syntax: 'SELECT MAX(col) FROM table', desc: 'Maximum value' },
            { cmd: 'GROUP BY', syntax: 'GROUP BY col', desc: 'Group rows' },
            { cmd: 'HAVING', syntax: 'HAVING COUNT(*) > 5', desc: 'Filter groups' },
        ],
    },
    {
        title: 'JOINs',
        commands: [
            { cmd: 'INNER JOIN', syntax: 'A INNER JOIN B ON A.id = B.a_id', desc: 'Only matching rows' },
            { cmd: 'LEFT JOIN', syntax: 'A LEFT JOIN B ON A.id = B.a_id', desc: 'All left + matching right' },
            { cmd: 'RIGHT JOIN', syntax: 'A RIGHT JOIN B ON A.id = B.a_id', desc: 'All right + matching left' },
            { cmd: 'FULL JOIN', syntax: 'A FULL OUTER JOIN B ON A.id = B.a_id', desc: 'All rows from both' },
            { cmd: 'CROSS JOIN', syntax: 'A CROSS JOIN B', desc: 'Cartesian product' },
            { cmd: 'SELF JOIN', syntax: 'A a1 JOIN A a2 ON a1.x = a2.y', desc: 'Table joined to itself' },
        ],
    },
    {
        title: 'Advanced',
        commands: [
            { cmd: 'WITH (CTE)', syntax: 'WITH cte AS (SELECT ...) SELECT * FROM cte;', desc: 'Common table expression' },
            { cmd: 'ROW_NUMBER()', syntax: 'ROW_NUMBER() OVER (ORDER BY col)', desc: 'Sequential row number' },
            { cmd: 'RANK()', syntax: 'RANK() OVER (PARTITION BY x ORDER BY y)', desc: 'Rank with gaps' },
            { cmd: 'LAG / LEAD', syntax: 'LAG(col, 1) OVER (ORDER BY col)', desc: 'Previous/next row value' },
            { cmd: 'BEGIN/COMMIT', syntax: 'BEGIN; ... COMMIT;', desc: 'Transaction control' },
            { cmd: 'EXPLAIN', syntax: 'EXPLAIN QUERY PLAN SELECT ...;', desc: 'View execution plan' },
        ],
    },
];

const executionOrder = [
    { step: 1, clause: 'FROM / JOIN', desc: 'Choose and join tables' },
    { step: 2, clause: 'WHERE', desc: 'Filter individual rows' },
    { step: 3, clause: 'GROUP BY', desc: 'Group the remaining rows' },
    { step: 4, clause: 'HAVING', desc: 'Filter groups' },
    { step: 5, clause: 'SELECT', desc: 'Select columns and compute' },
    { step: 6, clause: 'DISTINCT', desc: 'Remove duplicates' },
    { step: 7, clause: 'ORDER BY', desc: 'Sort the result' },
    { step: 8, clause: 'LIMIT / OFFSET', desc: 'Restrict output rows' },
];

export default function CheatsheetPage() {
    return (
        <div className="animate-fadeInUp">
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
                    📋 SQL <span className="gradient-text">Cheatsheet</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Quick reference for all SQL commands, syntax patterns, and execution order.
                </p>
            </div>

            {/* SQL Execution Order */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '24px',
                }}
            >
                <h2 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>⚙️ SQL Execution Order</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    SQL does NOT execute in the order you write it. Here is the actual execution order:
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px' }}>
                    {executionOrder.map((item) => (
                        <div
                            key={item.step}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '12px',
                                padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                                background: 'var(--bg-surface)', border: '1px solid var(--border-color)',
                            }}
                        >
                            <span
                                style={{
                                    width: '28px', height: '28px', borderRadius: '50%',
                                    background: 'var(--gradient-primary)', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    fontSize: '0.75rem', fontWeight: 700, color: '#fff', flexShrink: 0,
                                }}
                            >
                                {item.step}
                            </span>
                            <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>{item.clause}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* JOIN Visual Diagrams */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '24px',
                }}
            >
                <h2 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>🔗 JOIN Types Visual Guide</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                    {[
                        { name: 'INNER JOIN', desc: 'A ∩ B', left: false, right: false, center: true },
                        { name: 'LEFT JOIN', desc: 'All A + matching B', left: true, right: false, center: true },
                        { name: 'RIGHT JOIN', desc: 'All B + matching A', left: false, right: true, center: true },
                        { name: 'FULL JOIN', desc: 'All A + All B', left: true, right: true, center: true },
                    ].map((join) => (
                        <div key={join.name} style={{ textAlign: 'center', padding: '16px' }}>
                            {/* Simple Venn diagram using CSS */}
                            <div style={{ position: 'relative', width: '120px', height: '80px', margin: '0 auto 12px' }}>
                                <div
                                    style={{
                                        position: 'absolute', left: '10px', top: '5px',
                                        width: '65px', height: '65px', borderRadius: '50%',
                                        border: '2px solid #3b82f6',
                                        background: join.left ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                                    }}
                                />
                                <div
                                    style={{
                                        position: 'absolute', right: '10px', top: '5px',
                                        width: '65px', height: '65px', borderRadius: '50%',
                                        border: '2px solid #10b981',
                                        background: join.right ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                                    }}
                                />
                                {join.center && (
                                    <div
                                        style={{
                                            position: 'absolute', left: '50%', top: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            width: '20px', height: '40px',
                                            background: 'rgba(139, 92, 246, 0.25)',
                                            borderRadius: '50%',
                                        }}
                                    />
                                )}
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                                {join.name}
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{join.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Command Reference Tables */}
            {commandSections.map((section, idx) => (
                <section
                    key={idx}
                    style={{
                        background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '16px',
                    }}
                >
                    <h2 style={{ fontSize: '1.1rem', marginBottom: '14px' }}>{section.title}</h2>
                    <div style={{ overflowX: 'auto' }}>
                        <table className="cheatsheet-table">
                            <thead>
                                <tr>
                                    <th style={{ minWidth: '120px' }}>Command</th>
                                    <th style={{ minWidth: '280px' }}>Syntax</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {section.commands.map((cmd, i) => (
                                    <tr key={i}>
                                        <td><code style={{ fontWeight: 600 }}>{cmd.cmd}</code></td>
                                        <td><code style={{ fontSize: '0.78rem' }}>{cmd.syntax}</code></td>
                                        <td style={{ fontSize: '0.82rem' }}>{cmd.desc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            ))}

            {/* Aggregate Function Summary */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '16px',
                }}
            >
                <h2 style={{ fontSize: '1.1rem', marginBottom: '14px' }}>📊 Aggregate Functions Summary</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                    {[
                        { fn: 'COUNT(*)', desc: 'Total rows (including NULL)', color: '#3b82f6' },
                        { fn: 'COUNT(col)', desc: 'Non-NULL values', color: '#06b6d4' },
                        { fn: 'SUM(col)', desc: 'Total of numeric col', color: '#10b981' },
                        { fn: 'AVG(col)', desc: 'Average (ignores NULL)', color: '#f59e0b' },
                        { fn: 'MIN(col)', desc: 'Smallest value', color: '#8b5cf6' },
                        { fn: 'MAX(col)', desc: 'Largest value', color: '#f43f5e' },
                    ].map((agg, i) => (
                        <div
                            key={i}
                            style={{
                                padding: '14px', borderRadius: 'var(--radius-sm)',
                                background: 'var(--bg-surface)', border: '1px solid var(--border-color)',
                                textAlign: 'center',
                            }}
                        >
                            <code style={{ color: agg.color, fontSize: '0.85rem', fontWeight: 600 }}>{agg.fn}</code>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '6px' }}>{agg.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Tips */}
            <section
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '24px',
                }}
            >
                <h2 style={{ fontSize: '1.1rem', marginBottom: '14px' }}>💡 Quick Tips</h2>
                <div style={{ display: 'grid', gap: '8px' }}>
                    {[
                        'Always use WHERE with UPDATE and DELETE to avoid modifying all rows.',
                        'Use aliases (AS) for clarity in complex queries with JOINs.',
                        'Test SELECT before DELETE — replace DELETE FROM with SELECT * FROM.',
                        'Use LIMIT during development to avoid returning millions of rows.',
                        'Index columns used frequently in WHERE, JOIN, and ORDER BY.',
                        'Use EXPLAIN to understand how the database executes your query.',
                        'NULL is not equal to anything — always use IS NULL, never = NULL.',
                        'Use single quotes for strings, not double quotes.',
                    ].map((tip, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex', gap: '10px', padding: '8px 12px',
                                borderRadius: 'var(--radius-sm)', background: 'rgba(59, 130, 246, 0.04)',
                                fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5,
                            }}
                        >
                            <span style={{ color: 'var(--accent-emerald)', flexShrink: 0 }}>✓</span>
                            {tip}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
