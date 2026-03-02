/**
 * Intermediate SQL Topics - Complete curriculum data
 */

const intermediateTopics = [
    {
        id: 'joins',
        title: 'JOINS (INNER, LEFT, RIGHT, FULL)',
        level: 'intermediate',
        order: 1,
        explanation: `JOINs combine rows from two or more tables based on a related column. They are one of the most powerful and important SQL features.

**Types of JOINs:**

**INNER JOIN** — Returns only rows with matching values in both tables
**LEFT JOIN** — Returns all rows from left table + matching rows from right
**RIGHT JOIN** — Returns all rows from right table + matching rows from left
**FULL OUTER JOIN** — Returns all rows when there is a match in either table
**CROSS JOIN** — Returns the Cartesian product (every combination)
**SELF JOIN** — Joins a table with itself

**Visual Guide:**
- INNER JOIN: Only the intersection (∩)
- LEFT JOIN: Entire left circle + intersection
- RIGHT JOIN: Entire right circle + intersection
- FULL JOIN: Both entire circles`,
        syntax: `-- INNER JOIN
SELECT a.col, b.col
FROM tableA a
INNER JOIN tableB b ON a.key = b.key;

-- LEFT JOIN
SELECT a.col, b.col
FROM tableA a
LEFT JOIN tableB b ON a.key = b.key;

-- RIGHT JOIN (Not in SQLite, use LEFT JOIN with swapped tables)
SELECT a.col, b.col
FROM tableA a
RIGHT JOIN tableB b ON a.key = b.key;

-- FULL OUTER JOIN (emulated in SQLite)
SELECT a.col, b.col
FROM tableA a
LEFT JOIN tableB b ON a.key = b.key
UNION
SELECT a.col, b.col
FROM tableA a
RIGHT JOIN tableB b ON a.key = b.key;`,
        exampleQuery: `-- INNER JOIN: Employees with their departments
SELECT
  e.first_name,
  e.last_name,
  d.name AS department,
  d.location
FROM employees e
INNER JOIN departments d ON e.department_id = d.id
ORDER BY d.name, e.last_name;`,
        exampleTable: {
            name: 'Employees with Departments (INNER JOIN)',
            columns: ['first_name', 'last_name', 'department', 'location'],
            rows: [
                ['Alice', 'Johnson', 'Engineering', 'San Francisco'],
                ['Bob', 'Smith', 'Engineering', 'San Francisco'],
                ['Eve', 'Davis', 'Engineering', 'San Francisco'],
                ['Noah', 'Harris', 'Engineering', 'San Francisco'],
                ['Iris', 'Taylor', 'Engineering', 'San Francisco'],
                ['Frank', 'Miller', 'Finance', 'Boston'],
                ['Karen', 'Thomas', 'Finance', 'Boston'],
                ['Diana', 'Brown', 'Human Resources', 'Chicago'],
                ['Leo', 'Jackson', 'Human Resources', 'Chicago'],
                ['Charlie', 'Williams', 'Marketing', 'New York'],
                ['Grace', 'Wilson', 'Marketing', 'New York'],
                ['Mia', 'White', 'Marketing', 'New York'],
                ['Henry', 'Moore', 'Sales', 'Los Angeles'],
                ['Jack', 'Anderson', 'Sales', 'Los Angeles'],
                ['Olivia', 'Clark', 'Sales', 'Los Angeles'],
            ],
        },
        commonMistakes: [
            'Forgetting the ON clause (accidentally creating a CROSS JOIN)',
            'Using wrong column names in the JOIN condition',
            'Not using table aliases in multi-table queries',
            'Confusing LEFT and RIGHT JOIN directions',
        ],
        interviewQuestions: [
            'What is the difference between INNER JOIN and LEFT JOIN?',
            'How does a CROSS JOIN work?',
            'What is a self-join and when would you use it?',
            'Can you join more than two tables?',
        ],
        exercises: [
            'Find employees who are assigned to projects (JOIN employees, employee_projects, projects).',
            'Find departments that have no employees using a LEFT JOIN.',
            'Write a query that joins 3 tables to show employee, department, and project data.',
        ],
    },
    {
        id: 'subqueries',
        title: 'Subqueries',
        level: 'intermediate',
        order: 2,
        explanation: `A subquery is a query nested inside another query. Subqueries can appear in SELECT, FROM, WHERE, and HAVING clauses.

**Types of Subqueries:**

**Scalar Subquery** — Returns a single value
**Row Subquery** — Returns a single row
**Table Subquery** — Returns a complete result set
**Correlated Subquery** — References the outer query (runs once per row)

**Where Subqueries Can Appear:**
- In WHERE: Filter based on another query's result
- In FROM: Use a query result as a temporary table
- In SELECT: Calculate a value per row
- In HAVING: Filter groups based on another query`,
        syntax: `-- Subquery in WHERE
SELECT * FROM table1
WHERE column IN (SELECT column FROM table2 WHERE condition);

-- Scalar subquery in SELECT
SELECT col1,
  (SELECT AVG(col2) FROM table2) AS avg_val
FROM table1;

-- Subquery in FROM (Derived Table)
SELECT * FROM (
  SELECT col1, COUNT(*) AS cnt
  FROM table1
  GROUP BY col1
) AS subquery
WHERE cnt > 5;`,
        exampleQuery: `-- Find employees earning above average salary
SELECT first_name, last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`,
        exampleTable: {
            name: 'Above-Average Earners',
            columns: ['first_name', 'last_name', 'salary'],
            rows: [
                ['Eve', 'Davis', 110000],
                ['Noah', 'Harris', 105000],
                ['Iris', 'Taylor', 98000],
                ['Alice', 'Johnson', 95000],
                ['Frank', 'Miller', 92000],
                ['Henry', 'Moore', 88000],
                ['Bob', 'Smith', 85000],
            ],
        },
        commonMistakes: [
            'Using = with a subquery that returns multiple rows (use IN instead)',
            'Correlated subqueries being slow — they run once per outer row',
            'Not aliasing derived tables in the FROM clause',
            'Overusing subqueries when JOINs would be more efficient',
        ],
        interviewQuestions: [
            'What is a correlated subquery?',
            'When would you use a subquery vs a JOIN?',
            'Can a subquery return multiple columns?',
            'What is a derived table?',
        ],
        exercises: [
            'Find employees in the department with the highest average salary.',
            'Find departments that have more than 3 employees using a subquery.',
            'Write a correlated subquery to find each department\'s highest-paid employee.',
        ],
    },
    {
        id: 'nested-queries',
        title: 'Nested Queries',
        level: 'intermediate',
        order: 3,
        explanation: `Nested queries are subqueries placed within other subqueries, creating multiple levels of query nesting. While powerful, they should be used carefully for readability.

**Nesting Levels:**
- Level 1: Main query contains a subquery
- Level 2: That subquery contains another subquery
- Level 3+: Deeper nesting (try to avoid for readability)

**Best Practices:**
- Limit nesting to 2-3 levels maximum
- Consider using CTEs (WITH clause) for complex nested logic
- Always format with clear indentation
- Test each level independently before nesting`,
        syntax: `-- Two-level nested query
SELECT * FROM table1
WHERE col1 IN (
  SELECT col1 FROM table2
  WHERE col2 IN (
    SELECT col2 FROM table3
    WHERE condition
  )
);`,
        exampleQuery: `-- Find employees in departments that work on active projects
SELECT first_name, last_name, job_title
FROM employees
WHERE department_id IN (
  SELECT department_id FROM projects
  WHERE status = 'Active'
  AND department_id IN (
    SELECT id FROM departments
    WHERE budget > 200000
  )
);`,
        exampleTable: {
            name: 'Employees in High-Budget Active Depts',
            columns: ['first_name', 'last_name', 'job_title'],
            rows: [
                ['Alice', 'Johnson', 'Senior Developer'],
                ['Bob', 'Smith', 'Developer'],
                ['Eve', 'Davis', 'Lead Engineer'],
                ['Iris', 'Taylor', 'Senior Developer'],
                ['Noah', 'Harris', 'DevOps Engineer'],
                ['Diana', 'Brown', 'HR Specialist'],
                ['Leo', 'Jackson', 'HR Assistant'],
            ],
        },
        commonMistakes: [
            'Too many nesting levels making queries unreadable',
            'Not testing each level independently',
            'Performance issues with deeply nested correlated subqueries',
            'Not considering CTEs as a cleaner alternative',
        ],
        interviewQuestions: [
            'How many levels of nesting are recommended?',
            'What is a better alternative to deeply nested queries?',
            'How do you debug a nested query?',
            'When is nesting appropriate vs using JOINs?',
        ],
        exercises: [
            'Write a 2-level nested query to find employees on completed projects.',
            'Refactor a nested query into a JOIN-based query.',
            'Compare performance between nested queries and JOINs.',
        ],
    },
    {
        id: 'views',
        title: 'Views',
        level: 'intermediate',
        order: 4,
        explanation: `A View is a virtual table based on a SELECT query. It doesn't store data itself — it dynamically pulls data from underlying tables each time it's accessed.

**Benefits of Views:**
- **Simplification** — Complex queries become simple table references
- **Security** — Hide sensitive columns from users
- **Abstraction** — Decouple application from actual table structure
- **Reusability** — Define once, use everywhere

**Types:**
- **Simple View** — Based on a single table, can be updatable
- **Complex View** — Uses JOINs, aggregates, subqueries (usually read-only)
- **Materialized View** — Stores results physically (not in SQLite)`,
        syntax: `-- Create a view
CREATE VIEW view_name AS
SELECT col1, col2
FROM table_name
WHERE condition;

-- Use the view
SELECT * FROM view_name;

-- Drop a view
DROP VIEW IF EXISTS view_name;`,
        exampleQuery: `-- Create a view for department summary
CREATE VIEW IF NOT EXISTS dept_summary AS
SELECT
  d.name AS department,
  COUNT(e.id) AS employees,
  ROUND(AVG(e.salary), 2) AS avg_salary,
  MIN(e.salary) AS min_salary,
  MAX(e.salary) AS max_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.name;

-- Use the view
SELECT * FROM dept_summary ORDER BY avg_salary DESC;`,
        exampleTable: {
            name: 'dept_summary View',
            columns: ['department', 'employees', 'avg_salary', 'min_salary', 'max_salary'],
            rows: [
                ['Engineering', 5, 98600.0, 85000, 110000],
                ['Finance', 2, 85000.0, 78000, 92000],
                ['Marketing', 3, 76000.0, 72000, 81000],
                ['Sales', 3, 74333.33, 65000, 88000],
                ['Human Resources', 2, 65000.0, 62000, 68000],
            ],
        },
        commonMistakes: [
            'Trying to INSERT into a complex view (most are read-only)',
            'Creating views with SELECT * (breaks if table structure changes)',
            'Not using IF NOT EXISTS when creating views',
            'Creating too many views — they can impact performance',
        ],
        interviewQuestions: [
            'What is a view and how is it different from a table?',
            'Can you update data through a view?',
            'What is a materialized view?',
            'When would you use a view vs a table?',
        ],
        exercises: [
            'Create a view showing employee full names and their department names.',
            'Create a view for "active projects with team sizes".',
            'Drop and recreate a view with additional columns.',
        ],
    },
    {
        id: 'indexes',
        title: 'Indexes',
        level: 'intermediate',
        order: 5,
        explanation: `An Index is a data structure that improves the speed of data retrieval. Think of it like a book index — instead of scanning every page, you look up the entry directly.

**How Indexes Work:**
- Creates a sorted data structure (B-Tree) for the indexed column
- Speeds up SELECT, WHERE, JOIN, and ORDER BY operations
- Slows down INSERT, UPDATE, DELETE (index must be updated)

**Types of Indexes:**
- **Single-Column Index** — Index on one column
- **Composite Index** — Index on multiple columns
- **Unique Index** — Enforces uniqueness
- **Primary Key Index** — Automatically created for PRIMARY KEY

**When to Index:**
✅ Columns used frequently in WHERE clauses
✅ Columns used in JOIN conditions
✅ Columns used in ORDER BY
❌ Small tables (overhead not worth it)
❌ Columns with many NULLs
❌ Tables with heavy INSERT/UPDATE operations`,
        syntax: `-- Create index
CREATE INDEX idx_name ON table_name(column);

-- Create unique index
CREATE UNIQUE INDEX idx_name ON table_name(column);

-- Composite index
CREATE INDEX idx_name ON table_name(col1, col2);

-- Drop index
DROP INDEX IF EXISTS idx_name;`,
        exampleQuery: `-- Create an index on employee last_name
CREATE INDEX IF NOT EXISTS idx_emp_lastname
ON employees(last_name);

-- Create composite index
CREATE INDEX IF NOT EXISTS idx_emp_dept_salary
ON employees(department_id, salary);

-- View existing indexes
SELECT name, tbl_name FROM sqlite_master
WHERE type = 'index';`,
        exampleTable: {
            name: 'Database Indexes',
            columns: ['name', 'tbl_name'],
            rows: [
                ['sqlite_autoindex_employees_1', 'employees'],
                ['sqlite_autoindex_departments_1', 'departments'],
                ['idx_emp_lastname', 'employees'],
                ['idx_emp_dept_salary', 'employees'],
            ],
        },
        commonMistakes: [
            'Creating indexes on every column (too many indexes slow writes)',
            'Not indexing columns used in WHERE/JOIN',
            'Using wrong column order in composite indexes',
            'Forgetting that indexes consume storage space',
        ],
        interviewQuestions: [
            'What is an index and how does it improve performance?',
            'What is the downside of having too many indexes?',
            'What is a composite index and when should you use one?',
            'How does the column order in a composite index matter?',
        ],
        exercises: [
            'Create an index on the employees email column.',
            'Create a composite index for frequent WHERE + ORDER BY queries.',
            'List all indexes in the current database.',
        ],
    },
    {
        id: 'constraints',
        title: 'Constraints',
        level: 'intermediate',
        order: 6,
        explanation: `Constraints are rules enforced on table columns to ensure data integrity and accuracy. They prevent invalid data from being inserted.

**Types of Constraints:**

| Constraint | Description |
|-----------|-------------|
| NOT NULL | Column cannot be NULL |
| UNIQUE | All values must be distinct |
| PRIMARY KEY | NOT NULL + UNIQUE, identifies each row |
| FOREIGN KEY | Links to another table's PRIMARY KEY |
| CHECK | Validates data against a condition |
| DEFAULT | Sets a default value if none provided |

**Adding Constraints:**
- At table creation (column-level or table-level)
- After creation using ALTER TABLE (limited in SQLite)`,
        syntax: `-- Column-level constraints
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer TEXT NOT NULL,
  amount REAL CHECK(amount > 0),
  email TEXT UNIQUE,
  status TEXT DEFAULT 'pending'
);

-- Table-level constraints
CREATE TABLE order_items (
  order_id INTEGER,
  product_id INTEGER,
  quantity INTEGER CHECK(quantity > 0),
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);`,
        exampleQuery: `-- Create a table with various constraints
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price REAL CHECK(price >= 0),
  sku TEXT UNIQUE,
  category TEXT DEFAULT 'General'
);

INSERT INTO products VALUES (1, 'Laptop', 999.99, 'LAP001', 'Electronics');
INSERT INTO products VALUES (2, 'Mouse', 29.99, 'MOU001', 'Accessories');
INSERT INTO products (id, name, price, sku) VALUES (3, 'Monitor', 349.99, 'MON001');

SELECT * FROM products;`,
        exampleTable: {
            name: 'products (with constraints)',
            columns: ['id', 'name', 'price', 'sku', 'category'],
            rows: [
                [1, 'Laptop', 999.99, 'LAP001', 'Electronics'],
                [2, 'Mouse', 29.99, 'MOU001', 'Accessories'],
                [3, 'Monitor', 349.99, 'MON001', 'General'],
            ],
        },
        commonMistakes: [
            'Not making important fields NOT NULL',
            'Forgetting to add FOREIGN KEY constraints',
            'Using CHECK constraints that are too restrictive',
            'Not realizing SQLite has limited ALTER TABLE support',
        ],
        interviewQuestions: [
            'What is the difference between PRIMARY KEY and UNIQUE?',
            'What are FOREIGN KEY constraints used for?',
            'Can a table have multiple UNIQUE constraints?',
            'What is referential integrity?',
        ],
        exercises: [
            'Create a table with at least 4 different constraints.',
            'Try inserting invalid data and observe the error messages.',
            'Create two tables with a FOREIGN KEY relationship.',
        ],
    },
    {
        id: 'stored-procedures',
        title: 'Stored Procedures (Theory)',
        level: 'intermediate',
        order: 7,
        explanation: `A Stored Procedure is a precompiled set of SQL statements stored in the database. They are like functions that can accept parameters, execute logic, and return results.

**Note:** SQLite does NOT support stored procedures. This is a theoretical topic for interview preparation. Stored procedures are common in MySQL, PostgreSQL, SQL Server, and Oracle.

**Benefits:**
- **Performance** — Precompiled, faster execution
- **Reusability** — Write once, call many times
- **Security** — Users can execute without knowing the underlying SQL
- **Maintainability** — Central logic that can be updated

**Drawbacks:**
- Database-specific syntax (not portable)
- Harder to debug than application code
- Can become complex and hard to maintain
- Version control is more difficult`,
        syntax: `-- MySQL syntax (not executable in SQLite)
DELIMITER //
CREATE PROCEDURE GetEmployeesByDept(IN dept_id INT)
BEGIN
  SELECT first_name, last_name, salary
  FROM employees
  WHERE department_id = dept_id
  ORDER BY salary DESC;
END //
DELIMITER ;

-- Calling a stored procedure
CALL GetEmployeesByDept(1);

-- SQL Server syntax
CREATE PROCEDURE GetTopEarners
  @min_salary DECIMAL(10,2)
AS
BEGIN
  SELECT * FROM employees
  WHERE salary >= @min_salary;
END;

EXEC GetTopEarners @min_salary = 90000;`,
        exampleQuery: `-- Simulating a stored procedure concept with a parameterized query
-- In real databases, this would be a stored procedure
SELECT first_name, last_name, salary
FROM employees
WHERE department_id = 1
ORDER BY salary DESC;`,
        exampleTable: {
            name: 'Engineering Employees (simulated procedure result)',
            columns: ['first_name', 'last_name', 'salary'],
            rows: [
                ['Eve', 'Davis', 110000],
                ['Noah', 'Harris', 105000],
                ['Iris', 'Taylor', 98000],
                ['Alice', 'Johnson', 95000],
                ['Bob', 'Smith', 85000],
            ],
        },
        commonMistakes: [
            'Trying to create stored procedures in SQLite (not supported)',
            'Writing overly complex procedures with too much business logic',
            'Not handling errors within procedures',
            'Forgetting to set proper permissions on procedures',
        ],
        interviewQuestions: [
            'What is a stored procedure?',
            'Stored procedure vs function — what is the difference?',
            'What are the advantages and disadvantages of stored procedures?',
            'Can stored procedures return result sets?',
        ],
        exercises: [
            'Write pseudo-code for a stored procedure that gives employees a raise.',
            'Explain when you would choose a stored procedure over application code.',
            'Compare stored procedure syntax between MySQL and SQL Server.',
        ],
    },
    {
        id: 'triggers',
        title: 'Triggers (Theory)',
        level: 'intermediate',
        order: 8,
        explanation: `A Trigger is a special stored procedure that automatically executes when a specific event occurs on a table (INSERT, UPDATE, or DELETE).

**Trigger Timing:**
- **BEFORE** — Runs before the triggering event
- **AFTER** — Runs after the triggering event
- **INSTEAD OF** — Replaces the triggering event (used with views)

**Common Use Cases:**
- Audit logging (track who changed what and when)
- Data validation (complex rules beyond CHECK constraints)
- Maintaining derived/cached data
- Enforcing business rules
- Cascading changes to related tables

**Note:** SQLite supports basic triggers. This lesson covers the theory applicable to all RDBMS.`,
        syntax: `-- SQLite trigger syntax (basic support)
CREATE TRIGGER trigger_name
AFTER INSERT ON table_name
BEGIN
  -- SQL statements
  INSERT INTO audit_log (action, table_name, timestamp)
  VALUES ('INSERT', 'table_name', datetime('now'));
END;

-- MySQL trigger syntax
CREATE TRIGGER before_employee_update
BEFORE UPDATE ON employees
FOR EACH ROW
BEGIN
  INSERT INTO salary_changes (emp_id, old_salary, new_salary, change_date)
  VALUES (OLD.id, OLD.salary, NEW.salary, NOW());
END;`,
        exampleQuery: `-- SQLite actually supports triggers!
-- Create an audit table
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT,
  emp_name TEXT,
  changed_at TEXT
);

-- Create a trigger
CREATE TRIGGER IF NOT EXISTS log_new_employee
AFTER INSERT ON employees
BEGIN
  INSERT INTO audit_log (action, emp_name, changed_at)
  VALUES ('New Employee Added', NEW.first_name || ' ' || NEW.last_name, datetime('now'));
END;

-- View existing triggers
SELECT name, tbl_name FROM sqlite_master WHERE type = 'trigger';`,
        exampleTable: {
            name: 'Database Triggers',
            columns: ['name', 'tbl_name'],
            rows: [['log_new_employee', 'employees']],
        },
        commonMistakes: [
            'Creating triggers that call other triggers (trigger chains)',
            'Not considering performance impact of complex triggers',
            'Forgetting that triggers add hidden behavior to tables',
            'Not documenting triggers properly',
        ],
        interviewQuestions: [
            'What is a trigger and when is it executed?',
            'What are OLD and NEW in trigger context?',
            'What is the difference between BEFORE and AFTER triggers?',
            'Can a trigger prevent a DML operation?',
        ],
        exercises: [
            'Design a trigger for salary change auditing.',
            'Explain the risks of cascading triggers.',
            'Compare trigger support across different database systems.',
        ],
    },
];

export default intermediateTopics;
