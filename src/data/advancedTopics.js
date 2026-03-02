/**
 * Advanced SQL Topics - Complete curriculum data
 */

const advancedTopics = [
    {
        id: 'window-functions',
        title: 'Window Functions',
        level: 'advanced',
        order: 1,
        explanation: `Window functions perform calculations across a set of rows related to the current row, without collapsing them into a single output row (unlike GROUP BY).

**Key Concept:** Window functions operate on a "window" (a set of rows) and return a value for EACH row.

**Common Window Functions:**
- **ROW_NUMBER()** — Assigns a unique sequential integer
- **RANK()** — Rank with gaps for ties
- **DENSE_RANK()** — Rank without gaps
- **NTILE(n)** — Divides rows into n groups
- **LAG(col, n)** — Value from n rows before
- **LEAD(col, n)** — Value from n rows after
- **SUM/AVG/COUNT() OVER(...)** — Running aggregates

**OVER Clause:**
- PARTITION BY — Divides rows into groups
- ORDER BY — Defines the order within each partition
- ROWS/RANGE BETWEEN — Defines the window frame`,
        syntax: `-- Basic window function
SELECT col1,
  ROW_NUMBER() OVER (ORDER BY col1) AS row_num,
  RANK() OVER (ORDER BY col2 DESC) AS rank
FROM table_name;

-- With PARTITION BY
SELECT col1, col2,
  SUM(col2) OVER (PARTITION BY col1 ORDER BY col3) AS running_total
FROM table_name;

-- LAG and LEAD
SELECT col1,
  LAG(col1, 1) OVER (ORDER BY col2) AS prev_value,
  LEAD(col1, 1) OVER (ORDER BY col2) AS next_value
FROM table_name;`,
        exampleQuery: `SELECT
  first_name,
  department_id,
  salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS overall_rank,
  RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dept_rank,
  ROUND(AVG(salary) OVER (PARTITION BY department_id), 2) AS dept_avg
FROM employees
ORDER BY department_id, salary DESC;`,
        exampleTable: {
            name: 'Employee Rankings with Window Functions',
            columns: ['first_name', 'department_id', 'salary', 'overall_rank', 'dept_rank', 'dept_avg'],
            rows: [
                ['Eve', 1, 110000, 1, 1, 98600.0],
                ['Noah', 1, 105000, 2, 2, 98600.0],
                ['Iris', 1, 98000, 3, 3, 98600.0],
                ['Alice', 1, 95000, 4, 4, 98600.0],
                ['Bob', 1, 85000, 5, 5, 98600.0],
                ['Charlie', 2, 72000, 10, 3, 76000.0],
            ],
        },
        commonMistakes: [
            'Confusing window functions with GROUP BY (window functions don\'t collapse rows)',
            'Forgetting ORDER BY in OVER clause when using ranking functions',
            'Not understanding the difference between RANK and DENSE_RANK',
            'Using window functions in WHERE clause (not allowed — use subquery or CTE)',
        ],
        interviewQuestions: [
            'What is the difference between ROW_NUMBER, RANK, and DENSE_RANK?',
            'How does PARTITION BY differ from GROUP BY?',
            'What are LAG and LEAD used for?',
            'Can you use window functions in a WHERE clause?',
        ],
        exercises: [
            'Rank employees by salary within each department.',
            'Calculate a running total of salaries ordered by hire date.',
            'Find the salary difference between each employee and the next highest-paid in their department.',
        ],
    },
    {
        id: 'cte',
        title: 'CTE (WITH Clause)',
        level: 'advanced',
        order: 2,
        explanation: `A Common Table Expression (CTE) is a temporary named result set defined within the execution scope of a single statement. CTEs make complex queries more readable and maintainable.

**Benefits:**
- Improves readability of complex queries
- Can reference itself (recursive CTE)
- Replaces complex subqueries and nested queries
- Named, making intent clear
- Can be referenced multiple times in the main query

**Types:**
- **Non-Recursive CTE** — Simple temporary result set
- **Recursive CTE** — References itself, great for hierarchical data

**CTE vs Subquery:**
- CTEs are named and more readable
- CTEs can be referenced multiple times
- CTEs support recursion
- Subqueries might be optimized differently by the engine`,
        syntax: `-- Simple CTE
WITH cte_name AS (
  SELECT col1, col2
  FROM table_name
  WHERE condition
)
SELECT * FROM cte_name;

-- Multiple CTEs
WITH cte1 AS (
  SELECT ...
),
cte2 AS (
  SELECT ... FROM cte1
)
SELECT * FROM cte2;

-- Recursive CTE
WITH RECURSIVE cte_name AS (
  -- Base case
  SELECT 1 AS n
  UNION ALL
  -- Recursive case
  SELECT n + 1 FROM cte_name WHERE n < 10
)
SELECT * FROM cte_name;`,
        exampleQuery: `-- Find departments where avg salary exceeds company avg
WITH company_avg AS (
  SELECT ROUND(AVG(salary), 2) AS avg_sal FROM employees
),
dept_stats AS (
  SELECT
    department_id,
    COUNT(*) AS emp_count,
    ROUND(AVG(salary), 2) AS dept_avg
  FROM employees
  GROUP BY department_id
)
SELECT
  d.name AS department,
  ds.emp_count,
  ds.dept_avg,
  ca.avg_sal AS company_avg,
  ROUND(ds.dept_avg - ca.avg_sal, 2) AS difference
FROM dept_stats ds
JOIN departments d ON ds.department_id = d.id
CROSS JOIN company_avg ca
WHERE ds.dept_avg > ca.avg_sal
ORDER BY ds.dept_avg DESC;`,
        exampleTable: {
            name: 'Above-Average Departments',
            columns: ['department', 'emp_count', 'dept_avg', 'company_avg', 'difference'],
            rows: [
                ['Engineering', 5, 98600.0, 82933.33, 15666.67],
                ['Finance', 2, 85000.0, 82933.33, 2066.67],
            ],
        },
        commonMistakes: [
            'Forgetting the comma between multiple CTEs',
            'Trying to use CTE outside the statement it\'s defined in',
            'Infinite recursion in recursive CTEs (missing termination condition)',
            'Over-using CTEs when a simple query would suffice',
        ],
        interviewQuestions: [
            'What is a CTE and when would you use one?',
            'How does a recursive CTE work?',
            'CTE vs temporary table — what is the difference?',
            'Can you reference a CTE multiple times?',
        ],
        exercises: [
            'Rewrite a nested subquery using CTEs.',
            'Create a recursive CTE that generates numbers 1 through 20.',
            'Use multiple CTEs to build a complex report.',
        ],
    },
    {
        id: 'transactions',
        title: 'Transactions',
        level: 'advanced',
        order: 3,
        explanation: `A Transaction is a sequence of SQL operations treated as a single unit of work. Either ALL operations succeed, or NONE of them take effect.

**Transaction Control Statements:**
- **BEGIN / START TRANSACTION** — Starts a transaction
- **COMMIT** — Saves all changes permanently
- **ROLLBACK** — Undoes all changes since BEGIN
- **SAVEPOINT** — Creates a checkpoint within a transaction
- **ROLLBACK TO** — Rolls back to a specific savepoint

**Why Transactions Matter:**
Consider transferring money between bank accounts:
1. Deduct $100 from Account A
2. Add $100 to Account B

If step 2 fails without a transaction, money disappears! Transactions ensure both steps succeed or both fail.`,
        syntax: `-- Basic transaction
BEGIN TRANSACTION;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;

-- With error handling (rollback on failure)
BEGIN TRANSACTION;
  -- operations...
  -- if error occurs:
ROLLBACK;

-- Savepoints
BEGIN TRANSACTION;
  INSERT INTO orders VALUES (...);
  SAVEPOINT after_order;
  INSERT INTO order_items VALUES (...);
  -- if item insert fails:
  ROLLBACK TO after_order;
  -- order still exists
COMMIT;`,
        exampleQuery: `-- Demonstrate transaction in SQLite
BEGIN TRANSACTION;

-- Create a test table
CREATE TABLE IF NOT EXISTS bank_accounts (
  id INTEGER PRIMARY KEY,
  name TEXT,
  balance REAL
);

INSERT OR REPLACE INTO bank_accounts VALUES (1, 'Alice', 1000);
INSERT OR REPLACE INTO bank_accounts VALUES (2, 'Bob', 500);

COMMIT;

-- Show the accounts
SELECT * FROM bank_accounts;`,
        exampleTable: {
            name: 'bank_accounts',
            columns: ['id', 'name', 'balance'],
            rows: [
                [1, 'Alice', 1000],
                [2, 'Bob', 500],
            ],
        },
        commonMistakes: [
            'Forgetting to COMMIT (changes are lost)',
            'Long-running transactions that lock tables',
            'Not handling errors — always have a ROLLBACK plan',
            'Nesting transactions incorrectly',
        ],
        interviewQuestions: [
            'What is a transaction in SQL?',
            'What happens if a transaction is not committed?',
            'What is a SAVEPOINT?',
            'Explain the difference between COMMIT and ROLLBACK.',
        ],
        exercises: [
            'Simulate a bank transfer using a transaction.',
            'Use SAVEPOINT and ROLLBACK TO in a multi-step operation.',
            'Explain what happens if the database crashes mid-transaction.',
        ],
    },
    {
        id: 'acid-properties',
        title: 'ACID Properties',
        level: 'advanced',
        order: 4,
        explanation: `ACID is an acronym describing four properties that guarantee database transactions are processed reliably.

**A — Atomicity:**
"All or nothing." A transaction either completes entirely or has no effect at all. If any part fails, the entire transaction is rolled back.

**C — Consistency:**
A transaction brings the database from one valid state to another. All constraints, rules, and triggers are satisfied before and after the transaction.

**I — Isolation:**
Concurrent transactions do not interfere with each other. Each transaction behaves as if it's the only one running.

**D — Durability:**
Once a transaction is committed, its changes are permanent, even if the system crashes immediately after.

**Isolation Levels (from lowest to highest):**
1. READ UNCOMMITTED — Can read uncommitted data (dirty reads)
2. READ COMMITTED — Only reads committed data
3. REPEATABLE READ — Same query returns same results within a transaction
4. SERIALIZABLE — Full isolation, transactions execute sequentially`,
        syntax: `-- Setting isolation level (MySQL example, not SQLite)
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- SQLite is SERIALIZABLE by default
-- Demonstrating atomicity
BEGIN;
  INSERT INTO employees (id, first_name, last_name, email, department_id, salary, hire_date, job_title)
  VALUES (100, 'Test', 'User', 'test@co.com', 1, 50000, '2024-01-01', 'Intern');
  -- If next line fails, the INSERT above is also rolled back
  UPDATE departments SET budget = budget - 50000 WHERE id = 1;
COMMIT;`,
        exampleQuery: `-- SQLite ACID demonstration
-- Atomicity: this entire block succeeds or fails as one
BEGIN;
INSERT OR REPLACE INTO bank_accounts VALUES (3, 'Charlie', 750);
UPDATE bank_accounts SET balance = balance + 250 WHERE id = 1;
COMMIT;

SELECT * FROM bank_accounts ORDER BY id;`,
        exampleTable: {
            name: 'bank_accounts (after ACID transaction)',
            columns: ['id', 'name', 'balance'],
            rows: [
                [1, 'Alice', 1250],
                [2, 'Bob', 500],
                [3, 'Charlie', 750],
            ],
        },
        commonMistakes: [
            'Choosing too low an isolation level for critical data',
            'Choosing too high an isolation level causing performance issues',
            'Not understanding dirty reads, phantom reads, non-repeatable reads',
            'Assuming all databases default to the same isolation level',
        ],
        interviewQuestions: [
            'What does each letter in ACID stand for?',
            'What is the difference between the four isolation levels?',
            'What is a dirty read? A phantom read?',
            'How does SQLite handle isolation?',
        ],
        exercises: [
            'Explain each ACID property with a real-world analogy.',
            'Describe a scenario where atomicity prevents data corruption.',
            'Compare isolation levels and their trade-offs.',
        ],
    },
    {
        id: 'normalization',
        title: 'Normalization (1NF–BCNF)',
        level: 'advanced',
        order: 5,
        explanation: `Database Normalization is the process of organizing tables to minimize redundancy and dependency. It involves dividing large tables into smaller, related tables.

**Normal Forms:**

**1NF (First Normal Form):**
- Each column contains atomic (indivisible) values
- Each column contains values of a single type
- Each row is unique (has a primary key)
- No repeating groups
- ❌ \`skills: "Java, Python, SQL"\` → ✅ Separate rows or table

**2NF (Second Normal Form):**
- Must be in 1NF
- No partial dependencies (all non-key columns depend on the ENTIRE primary key)
- Relevant when you have a composite primary key

**3NF (Third Normal Form):**
- Must be in 2NF  
- No transitive dependencies (non-key column depends on another non-key column)
- ❌ employee → department_id → department_name (move dept_name to dept table)

**BCNF (Boyce-Codd Normal Form):**
- Must be in 3NF
- Every determinant is a candidate key
- Stricter version of 3NF for edge cases

**Denormalization:** Sometimes we intentionally break normalization rules for better read performance (data warehouses, reporting).`,
        syntax: `-- ❌ NOT in 1NF (multiple values in one column)
CREATE TABLE bad_employees (
  id INTEGER, name TEXT, skills TEXT
  -- skills: "Java, Python, SQL"
);

-- ✅ 1NF (atomic values)
CREATE TABLE employee_skills (
  employee_id INTEGER,
  skill TEXT,
  PRIMARY KEY (employee_id, skill)
);

-- ❌ NOT in 3NF (transitive dependency)
CREATE TABLE bad_orders (
  order_id INTEGER, customer_id INTEGER,
  customer_name TEXT, customer_email TEXT
  -- customer_name depends on customer_id, not order_id
);

-- ✅ 3NF (separate tables)
CREATE TABLE customers (
  id INTEGER PRIMARY KEY, name TEXT, email TEXT
);
CREATE TABLE orders_normalized (
  id INTEGER PRIMARY KEY, customer_id INTEGER,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);`,
        exampleQuery: `-- Our sample database is already normalized!
-- Let's verify the structure:
-- employees table has department_id (FK) instead of department name
-- This is 3NF - no transitive dependencies

SELECT
  'employees' AS table_name,
  COUNT(*) AS row_count
FROM employees
UNION ALL
SELECT 'departments', COUNT(*) FROM departments
UNION ALL
SELECT 'projects', COUNT(*) FROM projects
UNION ALL
SELECT 'employee_projects', COUNT(*) FROM employee_projects;`,
        exampleTable: {
            name: 'Normalized Database Structure',
            columns: ['table_name', 'row_count'],
            rows: [
                ['employees', 15],
                ['departments', 5],
                ['projects', 5],
                ['employee_projects', 12],
            ],
        },
        commonMistakes: [
            'Over-normalizing (too many small tables, complex JOINs)',
            'Under-normalizing (data redundancy, update anomalies)',
            'Not recognizing transitive dependencies',
            'Forgetting that normalization is a guideline, not an absolute rule',
        ],
        interviewQuestions: [
            'Explain 1NF, 2NF, 3NF, and BCNF.',
            'What are the advantages and disadvantages of normalization?',
            'What is denormalization and when would you use it?',
            'Give an example of a transitive dependency.',
        ],
        exercises: [
            'Identify the normal form of a given table schema.',
            'Normalize a denormalized table to 3NF.',
            'Explain when denormalization is acceptable.',
        ],
    },
    {
        id: 'query-optimization',
        title: 'Query Optimization',
        level: 'advanced',
        order: 6,
        explanation: `Query optimization improves the performance of SQL queries. A well-optimized query can be 10x-1000x faster than a poorly written one.

**Optimization Strategies:**

**1. Use Indexes Wisely:**
- Index columns in WHERE, JOIN, ORDER BY
- Avoid indexing columns with low selectivity
- Use composite indexes for multi-column queries

**2. Optimize SELECT:**
- Never use SELECT * in production
- Only select the columns you need
- Reduces I/O, memory, and network usage

**3. Optimize WHERE:**
- Put most restrictive conditions first
- Avoid functions on indexed columns (breaks index usage)
- Use EXISTS instead of IN for large subqueries

**4. JOIN Optimizations:**
- Use appropriate JOIN types
- Ensure JOIN columns are indexed
- Filter data before JOIN when possible

**5. Avoid Anti-Patterns:**
- SELECT DISTINCT often hides a bad JOIN
- Avoid correlated subqueries when possible
- Don't use HAVING to filter non-aggregated data`,
        syntax: `-- ❌ SLOW: Function on indexed column
SELECT * FROM employees WHERE UPPER(last_name) = 'SMITH';

-- ✅ FAST: Direct comparison
SELECT * FROM employees WHERE last_name = 'Smith';

-- ❌ SLOW: SELECT *
SELECT * FROM employees e JOIN departments d ON e.department_id = d.id;

-- ✅ FAST: Only needed columns
SELECT e.first_name, e.last_name, d.name
FROM employees e JOIN departments d ON e.department_id = d.id;

-- ❌ SLOW: IN with large subquery
SELECT * FROM employees WHERE department_id IN (SELECT id FROM departments WHERE budget > 300000);

-- ✅ FAST: EXISTS
SELECT * FROM employees e
WHERE EXISTS (SELECT 1 FROM departments d WHERE d.id = e.department_id AND d.budget > 300000);`,
        exampleQuery: `-- Analyze query execution
EXPLAIN QUERY PLAN
SELECT e.first_name, e.last_name, d.name
FROM employees e
JOIN departments d ON e.department_id = d.id
WHERE e.salary > 80000
ORDER BY e.salary DESC;`,
        exampleTable: {
            name: 'Query Plan',
            columns: ['id', 'parent', 'detail'],
            rows: [
                [2, 0, 'SCAN employees AS e'],
                [3, 0, 'SEARCH departments AS d USING INTEGER PRIMARY KEY (rowid=?)'],
            ],
        },
        commonMistakes: [
            'Premature optimization (optimize only when there\'s a problem)',
            'Not using EXPLAIN to understand query plans',
            'Adding indexes without measuring impact',
            'Optimizing for one query while degrading others',
        ],
        interviewQuestions: [
            'How would you optimize a slow query?',
            'What is a query execution plan?',
            'When should you use EXISTS vs IN?',
            'What is a full table scan and how do you avoid it?',
        ],
        exercises: [
            'Use EXPLAIN QUERY PLAN to analyze a complex query.',
            'Rewrite a slow query using optimization techniques.',
            'Compare execution plans before and after adding an index.',
        ],
    },
    {
        id: 'execution-plans',
        title: 'Execution Plans',
        level: 'advanced',
        order: 7,
        explanation: `An Execution Plan (or Query Plan) shows how the database engine will execute your query. It reveals the operations, their order, and the algorithms used.

**Reading Execution Plans:**

**Common Operations:**
- **SCAN** — Full table scan (reads every row) — slow for large tables
- **SEARCH** — Uses an index to find rows quickly
- **USING INDEX** — Index is being used
- **USING PRIMARY KEY** — Primary key lookup (fastest)

**What to Look For:**
- Full table scans on large tables (bad)
- Index usage (good)
- Sort operations (can be expensive)
- Temporary tables (may indicate optimization opportunities)

**Tools by Database:**
- SQLite: EXPLAIN QUERY PLAN
- MySQL: EXPLAIN or EXPLAIN ANALYZE
- PostgreSQL: EXPLAIN ANALYZE
- SQL Server: SET SHOWPLAN_XML ON`,
        syntax: `-- SQLite
EXPLAIN QUERY PLAN SELECT * FROM employees WHERE id = 5;

-- More detailed
EXPLAIN SELECT * FROM employees WHERE id = 5;

-- MySQL
EXPLAIN SELECT * FROM employees WHERE id = 5;
EXPLAIN ANALYZE SELECT * FROM employees WHERE id = 5;

-- PostgreSQL
EXPLAIN (ANALYZE, COSTS, VERBOSE, BUFFERS, FORMAT JSON)
SELECT * FROM employees WHERE id = 5;`,
        exampleQuery: `-- Compare two query plans
-- Plan 1: Using primary key (efficient)
EXPLAIN QUERY PLAN
SELECT * FROM employees WHERE id = 5;`,
        exampleTable: {
            name: 'Execution Plan (Primary Key Lookup)',
            columns: ['id', 'parent', 'detail'],
            rows: [
                [2, 0, 'SEARCH employees USING INTEGER PRIMARY KEY (rowid=?)'],
            ],
        },
        commonMistakes: [
            'Not checking execution plans for complex queries',
            'Ignoring full table scans on large tables',
            'Assuming the database always uses the best plan',
            'Not re-analyzing plans after schema changes',
        ],
        interviewQuestions: [
            'What is an execution plan?',
            'How do you read an execution plan?',
            'What does a full table scan mean?',
            'How do you force the database to use a specific index?',
        ],
        exercises: [
            'Run EXPLAIN QUERY PLAN on several queries and compare results.',
            'Create an index and observe how the execution plan changes.',
            'Identify which queries would benefit from an index based on their plans.',
        ],
    },
    {
        id: 'partitioning',
        title: 'Partitioning',
        level: 'advanced',
        order: 8,
        explanation: `Partitioning divides a large table into smaller, manageable pieces (partitions) while keeping it as a single logical table. Each partition can be stored and accessed independently.

**Note:** SQLite does NOT support native partitioning. This is a theoretical topic for interview preparation, commonly used in MySQL, PostgreSQL, Oracle, and SQL Server.

**Types of Partitioning:**

**Range Partitioning:**
- Divides data by value ranges (dates, numbers)
- Example: One partition per year of sales data

**List Partitioning:**
- Divides data by specific values
- Example: One partition per region

**Hash Partitioning:**
- Uses a hash function to distribute rows evenly
- Example: Distribute by customer_id

**Composite Partitioning:**
- Combines two partitioning strategies
- Example: Range by date, then hash by customer

**Benefits:**
- Faster queries (partition pruning)
- Easier data management (archive old partitions)
- Parallel query execution
- Improved maintenance (rebuild single partition)`,
        syntax: `-- MySQL Range Partitioning (not executable in SQLite)
CREATE TABLE sales (
  id INT,
  sale_date DATE,
  amount DECIMAL(10,2),
  region VARCHAR(50)
)
PARTITION BY RANGE (YEAR(sale_date)) (
  PARTITION p2022 VALUES LESS THAN (2023),
  PARTITION p2023 VALUES LESS THAN (2024),
  PARTITION p2024 VALUES LESS THAN (2025),
  PARTITION p_future VALUES LESS THAN MAXVALUE
);

-- PostgreSQL Range Partitioning
CREATE TABLE measurements (
  id SERIAL,
  recorded_at TIMESTAMP,
  value NUMERIC
) PARTITION BY RANGE (recorded_at);

CREATE TABLE measurements_2024 PARTITION OF measurements
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');`,
        exampleQuery: `-- Simulating partitioning concept in SQLite
-- We can manually partition data using separate tables

-- View employee distribution by department (simulating partitions)
SELECT
  department_id AS partition_key,
  COUNT(*) AS rows_in_partition,
  MIN(salary) AS min_val,
  MAX(salary) AS max_val
FROM employees
GROUP BY department_id
ORDER BY department_id;`,
        exampleTable: {
            name: 'Simulated Partitions',
            columns: ['partition_key', 'rows_in_partition', 'min_val', 'max_val'],
            rows: [
                [1, 5, 85000, 110000],
                [2, 3, 72000, 81000],
                [3, 2, 62000, 68000],
                [4, 2, 78000, 92000],
                [5, 3, 65000, 88000],
            ],
        },
        commonMistakes: [
            'Partitioning small tables (overhead not worth it)',
            'Choosing wrong partition key (queries don\'t benefit)',
            'Too many partitions (management overhead)',
            'Not understanding partition pruning',
        ],
        interviewQuestions: [
            'What is table partitioning?',
            'What are the different types of partitioning?',
            'When should you partition a table?',
            'What is partition pruning?',
        ],
        exercises: [
            'Design a partitioning strategy for a billion-row sales table.',
            'Explain the trade-offs between range and hash partitioning.',
            'When is partitioning better than indexing?',
        ],
    },
];

export default advancedTopics;
