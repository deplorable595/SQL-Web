/**
 * Beginner SQL Topics - Complete curriculum data
 * Each topic includes: explanation, syntax, example, output, mistakes, interview Qs, exercises
 */

const beginnerTopics = [
    {
        id: 'what-is-sql',
        title: 'What is SQL?',
        level: 'beginner',
        order: 1,
        explanation: `SQL (Structured Query Language) is the standard language for managing and manipulating relational databases. It allows you to create, read, update, and delete data stored in tables.

SQL was developed at IBM in the 1970s and has since become the universal language for database interaction. Almost every application you use — from social media to banking — relies on SQL behind the scenes.

**Key Points:**
- SQL is declarative — you describe *what* you want, not *how* to get it
- It works with relational databases (tables with rows and columns)
- SQL is case-insensitive for keywords (SELECT = select)
- Every major database system supports SQL (MySQL, PostgreSQL, SQLite, SQL Server, Oracle)`,
        syntax: `-- Basic SQL statement structure:
SELECT column1, column2
FROM table_name
WHERE condition;`,
        exampleQuery: `SELECT 'Hello, SQL!' AS greeting;`,
        exampleTable: {
            name: 'Result',
            columns: ['greeting'],
            rows: [['Hello, SQL!']],
        },
        commonMistakes: [
            'Forgetting the semicolon (;) at the end of statements',
            'Confusing SQL with a programming language — SQL is a query language',
            'Thinking SQL is only for large databases — even small apps use it',
        ],
        interviewQuestions: [
            'What does SQL stand for and what is it used for?',
            'Is SQL a programming language? Why or why not?',
            'Name five popular relational database management systems.',
            'What is the difference between SQL and NoSQL?',
        ],
        exercises: [
            'Write a SELECT statement that returns your name as a column called "my_name".',
            'Write a query that returns the numbers 1, 2, 3 as separate rows.',
            'Explain in your own words why SQL is called "declarative".',
        ],
    },
    {
        id: 'dbms-vs-rdbms',
        title: 'DBMS vs RDBMS',
        level: 'beginner',
        order: 2,
        explanation: `A **DBMS** (Database Management System) is software that manages databases. An **RDBMS** (Relational Database Management System) is a specific type of DBMS that stores data in structured tables with relationships between them.

**DBMS:**
- Stores data as files or documents
- No relationship between data sets
- Examples: File systems, XML databases

**RDBMS:**
- Stores data in tables (rows & columns)
- Supports relationships using keys (Primary Key, Foreign Key)
- Follows ACID properties for data integrity
- Examples: MySQL, PostgreSQL, SQLite, Oracle, SQL Server

**Key Differences:**

| Feature | DBMS | RDBMS |
|---------|------|-------|
| Data Storage | Files | Tables |
| Relationships | No | Yes (keys) |
| Integrity | Low | High (ACID) |
| Normalization | No | Yes |
| Users | Single | Multiple |`,
        syntax: `-- In RDBMS, data lives in tables:
-- Table: students
-- | id | name    | grade |
-- |----|---------|-------|
-- | 1  | Alice   | A     |
-- | 2  | Bob     | B     |`,
        exampleQuery: `-- View all tables in SQLite
SELECT name FROM sqlite_master WHERE type='table';`,
        exampleTable: {
            name: 'Tables in Database',
            columns: ['name'],
            rows: [['employees'], ['departments'], ['projects'], ['employee_projects']],
        },
        commonMistakes: [
            'Assuming all databases are relational — NoSQL databases exist too',
            'Confusing DBMS (general) with RDBMS (specific type)',
            'Thinking RDBMS cannot handle unstructured data',
        ],
        interviewQuestions: [
            'What is the main difference between DBMS and RDBMS?',
            'What are ACID properties?',
            'Give three examples of RDBMS.',
            'Can an RDBMS store unstructured data?',
        ],
        exercises: [
            'List three real-world applications that use an RDBMS.',
            'Describe the role of a Primary Key in an RDBMS.',
            'Run the example query above to see the sample tables.',
        ],
    },
    {
        id: 'sql-syntax',
        title: 'SQL Syntax',
        level: 'beginner',
        order: 3,
        explanation: `SQL follows a specific syntax structure. Understanding these rules is essential for writing correct queries.

**Key Syntax Rules:**
1. SQL keywords are NOT case-sensitive (SELECT = select = Select)
2. Table and column names CAN be case-sensitive depending on the database
3. Strings must be enclosed in single quotes ('text')
4. Each statement should end with a semicolon (;)
5. Comments use -- for single line and /* */ for multi-line
6. Whitespace and line breaks are ignored (format for readability)

**Statement Categories:**
- **DDL** (Data Definition Language): CREATE, ALTER, DROP
- **DML** (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE
- **DCL** (Data Control Language): GRANT, REVOKE
- **TCL** (Transaction Control Language): COMMIT, ROLLBACK`,
        syntax: `-- Single line comment

/* Multi-line
   comment */

-- DDL Example
CREATE TABLE table_name (
  column1 datatype,
  column2 datatype
);

-- DML Example
SELECT column1, column2
FROM table_name
WHERE condition
ORDER BY column1;`,
        exampleQuery: `-- Selecting specific columns with formatting
SELECT
  first_name,
  last_name,
  job_title
FROM employees
WHERE department_id = 1;`,
        exampleTable: {
            name: 'Engineering Department Employees',
            columns: ['first_name', 'last_name', 'job_title'],
            rows: [
                ['Alice', 'Johnson', 'Senior Developer'],
                ['Bob', 'Smith', 'Developer'],
                ['Eve', 'Davis', 'Lead Engineer'],
                ['Iris', 'Taylor', 'Senior Developer'],
                ['Noah', 'Harris', 'DevOps Engineer'],
            ],
        },
        commonMistakes: [
            'Using double quotes instead of single quotes for string values',
            'Forgetting commas between column names in SELECT',
            'Missing FROM clause after SELECT',
            'Not ending statements with semicolons',
        ],
        interviewQuestions: [
            'What are the categories of SQL statements?',
            'What is the difference between DDL and DML?',
            'Are SQL keywords case-sensitive?',
            'How do you write comments in SQL?',
        ],
        exercises: [
            'Write a SELECT query with proper formatting and a comment.',
            'Identify and fix the errors in: select name lastname from employee where id = 1',
            'Categorize these statements: CREATE, SELECT, GRANT, ROLLBACK.',
        ],
    },
    {
        id: 'data-types',
        title: 'Data Types',
        level: 'beginner',
        order: 4,
        explanation: `Every column in a SQL table has a data type that defines what kind of data it can store. Choosing the right data type is crucial for data integrity and performance.

**Common SQL Data Types:**

**Numeric:**
- INTEGER / INT — Whole numbers
- REAL / FLOAT / DOUBLE — Decimal numbers
- DECIMAL(p,s) — Exact decimal with precision and scale

**Text:**
- CHAR(n) — Fixed-length string
- VARCHAR(n) — Variable-length string (up to n characters)
- TEXT — Unlimited length string

**Date/Time:**
- DATE — Date only (YYYY-MM-DD)
- TIME — Time only (HH:MM:SS)
- DATETIME / TIMESTAMP — Date and time combined

**Other:**
- BOOLEAN — TRUE or FALSE
- BLOB — Binary data (images, files)
- NULL — Represents missing/unknown data`,
        syntax: `CREATE TABLE example (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME,
  description TEXT
);`,
        exampleQuery: `SELECT
  typeof(id) AS id_type,
  typeof(first_name) AS name_type,
  typeof(salary) AS salary_type
FROM employees
LIMIT 1;`,
        exampleTable: {
            name: 'Column Data Types',
            columns: ['id_type', 'name_type', 'salary_type'],
            rows: [['integer', 'text', 'real']],
        },
        commonMistakes: [
            'Using VARCHAR without specifying length',
            'Storing numbers as TEXT — causes sorting problems',
            'Not considering NULL as a possible value',
            'Using FLOAT for financial data — use DECIMAL instead',
        ],
        interviewQuestions: [
            'What is the difference between CHAR and VARCHAR?',
            'Why should you avoid FLOAT for currency values?',
            'What is NULL in SQL?',
            'What data type would you use for a phone number? Why?',
        ],
        exercises: [
            'Create a table called "products" with columns: id (integer), name (text), price (decimal), in_stock (boolean).',
            'Explain why a phone number should be stored as VARCHAR, not INTEGER.',
            'What happens if you try to insert a string into an INTEGER column?',
        ],
    },
    {
        id: 'create-table',
        title: 'CREATE TABLE',
        level: 'beginner',
        order: 5,
        explanation: `The CREATE TABLE statement creates a new table in the database. You define the table name, column names, data types, and optional constraints.

**Constraints:**
- **PRIMARY KEY** — Uniquely identifies each row
- **NOT NULL** — Column cannot be empty
- **UNIQUE** — All values must be different
- **DEFAULT** — Sets a default value
- **CHECK** — Validates data against a condition
- **FOREIGN KEY** — Links to another table`,
        syntax: `CREATE TABLE table_name (
  column1 datatype constraint,
  column2 datatype constraint,
  column3 datatype DEFAULT value,
  PRIMARY KEY (column1),
  FOREIGN KEY (column2) REFERENCES other_table(id)
);`,
        exampleQuery: `CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  age INTEGER CHECK(age >= 0),
  gpa REAL DEFAULT 0.0
);

-- Verify it was created
SELECT name FROM sqlite_master WHERE type='table' AND name='students';`,
        exampleTable: {
            name: 'Result',
            columns: ['name'],
            rows: [['students']],
        },
        commonMistakes: [
            'Forgetting to add PRIMARY KEY',
            'Creating a table that already exists (use IF NOT EXISTS)',
            'Not specifying NOT NULL for required fields',
            'Using reserved words as table/column names',
        ],
        interviewQuestions: [
            'What is a PRIMARY KEY and why is it important?',
            'What is the difference between UNIQUE and PRIMARY KEY?',
            'What does FOREIGN KEY do?',
            'How do you create a table only if it doesn\'t exist?',
        ],
        exercises: [
            'Create a table called "orders" with id, customer_name, amount, and order_date.',
            'Create a table with a FOREIGN KEY referencing the departments table.',
            'Use CREATE TABLE IF NOT EXISTS and explain when to use it.',
        ],
    },
    {
        id: 'insert',
        title: 'INSERT INTO',
        level: 'beginner',
        order: 6,
        explanation: `The INSERT INTO statement adds new rows to a table. You can insert a single row, multiple rows, or insert data from another table.

**Three ways to INSERT:**
1. Specify columns and values
2. Insert values for all columns (in order)
3. Insert from a SELECT query`,
        syntax: `-- Method 1: Specify columns
INSERT INTO table_name (col1, col2, col3)
VALUES ('val1', 'val2', 'val3');

-- Method 2: All columns (in order)
INSERT INTO table_name
VALUES (val1, val2, val3);

-- Method 3: Insert from SELECT
INSERT INTO table_name (col1, col2)
SELECT colA, colB FROM other_table;`,
        exampleQuery: `-- First create the table
CREATE TABLE IF NOT EXISTS test_students (
  id INTEGER PRIMARY KEY,
  name TEXT,
  grade TEXT
);

-- Insert data
INSERT INTO test_students VALUES (1, 'Alice', 'A');
INSERT INTO test_students VALUES (2, 'Bob', 'B');
INSERT INTO test_students VALUES (3, 'Charlie', 'A');

-- View the inserted data
SELECT * FROM test_students;`,
        exampleTable: {
            name: 'test_students',
            columns: ['id', 'name', 'grade'],
            rows: [
                [1, 'Alice', 'A'],
                [2, 'Bob', 'B'],
                [3, 'Charlie', 'A'],
            ],
        },
        commonMistakes: [
            'Not matching the number of values to columns',
            'Forgetting single quotes around string values',
            'Inserting a duplicate PRIMARY KEY value',
            'Wrong column order when not specifying column names',
        ],
        interviewQuestions: [
            'What are the different ways to insert data in SQL?',
            'How do you insert multiple rows at once?',
            'What happens if you try to insert a duplicate primary key?',
            'Can you insert data into only some columns of a table?',
        ],
        exercises: [
            'Insert 3 rows into the employees table.',
            'Insert data into only the name and email columns.',
            'Copy all engineering employees into a new table using INSERT with SELECT.',
        ],
    },
    {
        id: 'select',
        title: 'SELECT',
        level: 'beginner',
        order: 7,
        explanation: `SELECT is the most commonly used SQL statement. It retrieves data from one or more tables. You can select specific columns, all columns, or computed values.

**Key Concepts:**
- Use \`*\` to select all columns
- Use column names to select specific columns
- Use AS to create aliases (rename columns in output)
- Use DISTINCT to remove duplicate rows
- SELECT can also do calculations and call functions`,
        syntax: `-- Select all columns
SELECT * FROM table_name;

-- Select specific columns
SELECT col1, col2 FROM table_name;

-- With alias
SELECT col1 AS "Column Name" FROM table_name;

-- Distinct values
SELECT DISTINCT col1 FROM table_name;

-- Computed column
SELECT col1, col2 * 1.1 AS increased FROM table_name;`,
        exampleQuery: `SELECT
  first_name || ' ' || last_name AS full_name,
  job_title,
  salary,
  ROUND(salary / 12, 2) AS monthly_salary
FROM employees
LIMIT 5;`,
        exampleTable: {
            name: 'Employee Salaries',
            columns: ['full_name', 'job_title', 'salary', 'monthly_salary'],
            rows: [
                ['Alice Johnson', 'Senior Developer', 95000, 7916.67],
                ['Bob Smith', 'Developer', 85000, 7083.33],
                ['Charlie Williams', 'Marketing Manager', 72000, 6000.0],
                ['Diana Brown', 'HR Specialist', 68000, 5666.67],
                ['Eve Davis', 'Lead Engineer', 110000, 9166.67],
            ],
        },
        commonMistakes: [
            'Using SELECT * in production queries (select only needed columns)',
            'Forgetting commas between column names',
            'Not using aliases for computed columns',
            'Confusing column alias with table alias',
        ],
        interviewQuestions: [
            'What does SELECT * do?',
            'How do you remove duplicate results?',
            'What is a column alias and how do you create one?',
            'Can SELECT work without a FROM clause?',
        ],
        exercises: [
            'Select all employees with their full name and salary.',
            'Select distinct department IDs from the employees table.',
            'Create a query that shows salary with a 10% raise as a new column.',
        ],
    },
    {
        id: 'where',
        title: 'WHERE Clause',
        level: 'beginner',
        order: 8,
        explanation: `The WHERE clause filters rows based on conditions. Only rows that satisfy the condition are included in the result.

**Comparison Operators:**
- \`=\` Equal
- \`<>\` or \`!=\` Not equal
- \`<\`, \`>\`, \`<=\`, \`>=\` Comparison
- \`BETWEEN\` Range check
- \`IN\` Match against a list
- \`LIKE\` Pattern matching (% = any characters, _ = one character)
- \`IS NULL\` / \`IS NOT NULL\` Check for NULL
- \`AND\`, \`OR\`, \`NOT\` Logical operators`,
        syntax: `SELECT columns FROM table
WHERE condition;

-- Multiple conditions
SELECT columns FROM table
WHERE condition1 AND condition2;

-- Pattern matching
SELECT columns FROM table
WHERE column LIKE 'pattern%';

-- Range
SELECT columns FROM table
WHERE column BETWEEN value1 AND value2;`,
        exampleQuery: `SELECT first_name, last_name, salary, job_title
FROM employees
WHERE salary > 80000
  AND department_id = 1
ORDER BY salary DESC;`,
        exampleTable: {
            name: 'High-Earning Engineers',
            columns: ['first_name', 'last_name', 'salary', 'job_title'],
            rows: [
                ['Eve', 'Davis', 110000, 'Lead Engineer'],
                ['Noah', 'Harris', 105000, 'DevOps Engineer'],
                ['Iris', 'Taylor', 98000, 'Senior Developer'],
                ['Alice', 'Johnson', 95000, 'Senior Developer'],
                ['Bob', 'Smith', 85000, 'Developer'],
            ],
        },
        commonMistakes: [
            'Using = instead of IS NULL to check for NULL',
            'Forgetting that LIKE is case-sensitive in some databases',
            'Wrong operator precedence with AND/OR (use parentheses)',
            'Using WHERE with aggregate functions (use HAVING instead)',
        ],
        interviewQuestions: [
            'What is the difference between WHERE and HAVING?',
            'How do you check for NULL values?',
            'What wildcard characters does LIKE support?',
            'How does operator precedence work with AND and OR?',
        ],
        exercises: [
            'Find all employees with salary between 70000 and 90000.',
            'Find employees whose name starts with "A" or "E".',
            'Find all employees NOT in department 1 or 2.',
        ],
    },
    {
        id: 'order-by',
        title: 'ORDER BY',
        level: 'beginner',
        order: 9,
        explanation: `ORDER BY sorts the result set by one or more columns. By default, it sorts in ascending order (ASC). Use DESC for descending order.

**Key Points:**
- ASC = Ascending (A-Z, 0-9) — default
- DESC = Descending (Z-A, 9-0)
- You can sort by multiple columns
- You can sort by column position (1, 2, 3...)
- NULL values are sorted first or last depending on the database
- You can sort by expressions or aliases`,
        syntax: `-- Ascending (default)
SELECT * FROM table ORDER BY column1;

-- Descending
SELECT * FROM table ORDER BY column1 DESC;

-- Multiple columns
SELECT * FROM table ORDER BY col1 ASC, col2 DESC;

-- By column position
SELECT col1, col2 FROM table ORDER BY 2 DESC;`,
        exampleQuery: `SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC
LIMIT 5;`,
        exampleTable: {
            name: 'Top 5 Earners',
            columns: ['first_name', 'last_name', 'salary'],
            rows: [
                ['Eve', 'Davis', 110000],
                ['Noah', 'Harris', 105000],
                ['Iris', 'Taylor', 98000],
                ['Alice', 'Johnson', 95000],
                ['Frank', 'Miller', 92000],
            ],
        },
        commonMistakes: [
            'Assuming results are ordered without ORDER BY (they are not guaranteed)',
            'Using column aliases in ORDER BY that don\'t exist',
            'Sorting by a column not in SELECT (works but can confuse)',
            'Not specifying ASC or DESC when both directions are needed',
        ],
        interviewQuestions: [
            'What is the default sort order in ORDER BY?',
            'Can you sort by a column not in the SELECT list?',
            'How are NULL values handled in ORDER BY?',
            'What is the difference between ORDER BY name and ORDER BY 1?',
        ],
        exercises: [
            'Sort employees by last name alphabetically.',
            'Sort employees by department_id ASC, then salary DESC.',
            'Find the 3 lowest-paid employees.',
        ],
    },
    {
        id: 'limit',
        title: 'LIMIT',
        level: 'beginner',
        order: 10,
        explanation: `LIMIT restricts the number of rows returned by a query. It is often used with ORDER BY to get "top N" results, and with OFFSET for pagination.

**Database Variations:**
- SQLite, MySQL, PostgreSQL: LIMIT n
- SQL Server: TOP n
- Oracle: FETCH FIRST n ROWS ONLY

**Pagination:**
Use LIMIT with OFFSET to skip rows:
- Page 1: LIMIT 10 OFFSET 0
- Page 2: LIMIT 10 OFFSET 10
- Page 3: LIMIT 10 OFFSET 20`,
        syntax: `-- Basic LIMIT
SELECT * FROM table LIMIT n;

-- With OFFSET (skip rows)
SELECT * FROM table LIMIT n OFFSET skip;

-- Combined with ORDER BY
SELECT * FROM table ORDER BY column DESC LIMIT n;`,
        exampleQuery: `-- Pagination example: Get employees 6-10
SELECT id, first_name, last_name, salary
FROM employees
ORDER BY id
LIMIT 5 OFFSET 5;`,
        exampleTable: {
            name: 'Employees (Page 2)',
            columns: ['id', 'first_name', 'last_name', 'salary'],
            rows: [
                [6, 'Frank', 'Miller', 92000],
                [7, 'Grace', 'Wilson', 75000],
                [8, 'Henry', 'Moore', 88000],
                [9, 'Iris', 'Taylor', 98000],
                [10, 'Jack', 'Anderson', 65000],
            ],
        },
        commonMistakes: [
            'Using LIMIT without ORDER BY — results are unpredictable',
            'Confusing OFFSET start (it is 0-based)',
            'Using LIMIT syntax across different database systems',
            'Performance issues with large OFFSET values',
        ],
        interviewQuestions: [
            'How do you implement pagination in SQL?',
            'What is the difference between LIMIT and TOP?',
            'Does LIMIT without ORDER BY guarantee the same results each time?',
            'How would you get the 5th highest salary?',
        ],
        exercises: [
            'Get the top 3 highest-paid employees.',
            'Implement page 3 of results with 5 rows per page.',
            'Find the employee with the 3rd lowest salary.',
        ],
    },
    {
        id: 'update',
        title: 'UPDATE',
        level: 'beginner',
        order: 11,
        explanation: `The UPDATE statement modifies existing data in a table. Always use a WHERE clause to specify which rows to update — without it, ALL rows will be changed!

**Key Points:**
- Always use WHERE to target specific rows
- You can update multiple columns at once
- You can use expressions and calculations
- Some databases support UPDATE with JOIN
- Always test with SELECT first before running UPDATE`,
        syntax: `-- Update specific rows
UPDATE table_name
SET column1 = value1, column2 = value2
WHERE condition;

-- Update with calculation
UPDATE table_name
SET salary = salary * 1.10
WHERE department_id = 1;

-- Update all rows (DANGER!)
UPDATE table_name
SET column1 = value1;`,
        exampleQuery: `-- Let's see before the update
SELECT first_name, salary FROM employees WHERE id = 2;`,
        exampleTable: {
            name: 'Before Update',
            columns: ['first_name', 'salary'],
            rows: [['Bob', 85000]],
        },
        commonMistakes: [
            'Forgetting the WHERE clause — updates ALL rows!',
            'Not testing with SELECT before running UPDATE',
            'Updating a PRIMARY KEY value (can break relationships)',
            'Not wrapping updates in transactions for safety',
        ],
        interviewQuestions: [
            'What happens if you run UPDATE without WHERE?',
            'How do you update multiple columns at once?',
            'Can you use a subquery in an UPDATE statement?',
            'How do you safely test an UPDATE before executing it?',
        ],
        exercises: [
            'Give all Engineering employees a 10% raise.',
            'Change Bob\'s job title to "Senior Developer".',
            'Update the department location for department_id = 2.',
        ],
    },
    {
        id: 'delete',
        title: 'DELETE',
        level: 'beginner',
        order: 12,
        explanation: `The DELETE statement removes rows from a table. Like UPDATE, always use a WHERE clause to target specific rows.

**DELETE vs TRUNCATE vs DROP:**
- **DELETE** — Removes specific rows, can use WHERE, can be rolled back
- **TRUNCATE** — Removes ALL rows quickly, cannot use WHERE, resets auto-increment
- **DROP** — Removes the entire table structure and data

**Safety Tips:**
1. Always use WHERE
2. Test with SELECT first
3. Use transactions (BEGIN/ROLLBACK)
4. Back up data before mass deletes`,
        syntax: `-- Delete specific rows
DELETE FROM table_name WHERE condition;

-- Delete all rows (DANGER!)
DELETE FROM table_name;

-- Safe delete pattern
BEGIN TRANSACTION;
DELETE FROM table_name WHERE condition;
-- Check results, then COMMIT or ROLLBACK;`,
        exampleQuery: `-- First, let's see what we'd delete (always test first!)
SELECT * FROM employees WHERE id > 13;`,
        exampleTable: {
            name: 'Rows to Delete',
            columns: ['id', 'first_name', 'last_name', 'email', 'department_id', 'salary', 'hire_date', 'job_title'],
            rows: [
                [14, 'Noah', 'Harris', 'noah@company.com', 1, 105000, '2019-01-20', 'DevOps Engineer'],
                [15, 'Olivia', 'Clark', 'olivia@company.com', 5, 70000, '2021-07-30', 'Sales Representative'],
            ],
        },
        commonMistakes: [
            'Forgetting WHERE — deletes ALL data!',
            'Not testing with SELECT before DELETE',
            'Confusing DELETE (rows) with DROP (table)',
            'Deleting rows that are referenced by foreign keys',
        ],
        interviewQuestions: [
            'What is the difference between DELETE, TRUNCATE, and DROP?',
            'Can you roll back a DELETE? What about TRUNCATE?',
            'How do you delete rows that match a subquery?',
            'What is a cascading delete?',
        ],
        exercises: [
            'Delete all employees with salary less than 65000.',
            'Write a safe DELETE using a transaction.',
            'Explain the difference between DELETE and TRUNCATE.',
        ],
    },
    {
        id: 'aggregate-functions',
        title: 'Aggregate Functions',
        level: 'beginner',
        order: 13,
        explanation: `Aggregate functions perform calculations on a set of rows and return a single value. They are essential for data analysis and reporting.

**Common Aggregate Functions:**
- **COUNT()** — Number of rows
- **SUM()** — Total of numeric column
- **AVG()** — Average value
- **MIN()** — Smallest value
- **MAX()** — Largest value

**Key Rules:**
- Aggregate functions ignore NULL values (except COUNT(*))
- COUNT(*) counts all rows including NULLs
- COUNT(column) counts non-NULL values
- You can use DISTINCT inside aggregates: COUNT(DISTINCT col)`,
        syntax: `SELECT
  COUNT(*) AS total_rows,
  SUM(column) AS total,
  AVG(column) AS average,
  MIN(column) AS minimum,
  MAX(column) AS maximum
FROM table_name
WHERE condition;`,
        exampleQuery: `SELECT
  COUNT(*) AS total_employees,
  ROUND(AVG(salary), 2) AS avg_salary,
  MIN(salary) AS min_salary,
  MAX(salary) AS max_salary,
  SUM(salary) AS total_payroll
FROM employees;`,
        exampleTable: {
            name: 'Employee Statistics',
            columns: ['total_employees', 'avg_salary', 'min_salary', 'max_salary', 'total_payroll'],
            rows: [[15, 82933.33, 62000, 110000, 1244000]],
        },
        commonMistakes: [
            'Using aggregate functions with non-aggregated columns without GROUP BY',
            'Assuming AVG counts NULLs — it does not',
            'Confusing COUNT(*) with COUNT(column)',
            'Using WHERE instead of HAVING to filter aggregated results',
        ],
        interviewQuestions: [
            'What is the difference between COUNT(*) and COUNT(column_name)?',
            'How do aggregate functions handle NULL?',
            'Can you use an aggregate function in a WHERE clause?',
            'What does COUNT(DISTINCT column) do?',
        ],
        exercises: [
            'Find the average salary per department.',
            'Count the number of distinct job titles.',
            'Find the department with the highest total salary.',
        ],
    },
    {
        id: 'group-by',
        title: 'GROUP BY',
        level: 'beginner',
        order: 14,
        explanation: `GROUP BY groups rows that have the same values in specified columns into summary rows. It is almost always used with aggregate functions.

**How it works:**
1. SQL groups rows with matching values in GROUP BY columns
2. Aggregate functions are applied to each group
3. One result row is returned per group

**Rules:**
- Every column in SELECT must be either in GROUP BY or an aggregate function
- GROUP BY comes after WHERE and before HAVING and ORDER BY
- You can group by multiple columns
- Column position numbers can be used (GROUP BY 1, 2)`,
        syntax: `SELECT column, AGG_FUNC(column2)
FROM table
WHERE condition
GROUP BY column
ORDER BY column;

-- Multiple columns
SELECT col1, col2, COUNT(*)
FROM table
GROUP BY col1, col2;`,
        exampleQuery: `SELECT
  d.name AS department,
  COUNT(e.id) AS employee_count,
  ROUND(AVG(e.salary), 2) AS avg_salary,
  SUM(e.salary) AS total_salary
FROM employees e
JOIN departments d ON e.department_id = d.id
GROUP BY d.name
ORDER BY avg_salary DESC;`,
        exampleTable: {
            name: 'Department Summary',
            columns: ['department', 'employee_count', 'avg_salary', 'total_salary'],
            rows: [
                ['Engineering', 5, 98600.0, 493000],
                ['Finance', 2, 85000.0, 170000],
                ['Sales', 3, 74333.33, 223000],
                ['Marketing', 3, 76000.0, 228000],
                ['Human Resources', 2, 65000.0, 130000],
            ],
        },
        commonMistakes: [
            'Selecting a column not in GROUP BY or an aggregate',
            'Putting GROUP BY before WHERE',
            'Using WHERE to filter groups (use HAVING instead)',
            'Grouping by the wrong column, creating incorrect summaries',
        ],
        interviewQuestions: [
            'What is the purpose of GROUP BY?',
            'Can you use WHERE with GROUP BY?',
            'What SQL rule applies to columns in SELECT when using GROUP BY?',
            'How do you group by multiple columns?',
        ],
        exercises: [
            'Count employees per department.',
            'Find the average salary by job title.',
            'Group employees by hire year and count them.',
        ],
    },
    {
        id: 'having',
        title: 'HAVING',
        level: 'beginner',
        order: 15,
        explanation: `HAVING filters groups created by GROUP BY. It works like WHERE, but for aggregated data.

**WHERE vs HAVING:**
- **WHERE** filters individual rows BEFORE grouping
- **HAVING** filters groups AFTER aggregation

**Execution Order:**
1. FROM → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT → 6. ORDER BY → 7. LIMIT

This means WHERE cannot use aggregate functions, but HAVING can.`,
        syntax: `SELECT column, AGG_FUNC(column2)
FROM table
WHERE row_condition
GROUP BY column
HAVING group_condition
ORDER BY column;`,
        exampleQuery: `SELECT
  d.name AS department,
  COUNT(e.id) AS emp_count,
  ROUND(AVG(e.salary), 2) AS avg_salary
FROM employees e
JOIN departments d ON e.department_id = d.id
GROUP BY d.name
HAVING COUNT(e.id) >= 3
ORDER BY avg_salary DESC;`,
        exampleTable: {
            name: 'Departments with 3+ Employees',
            columns: ['department', 'emp_count', 'avg_salary'],
            rows: [
                ['Engineering', 5, 98600.0],
                ['Marketing', 3, 76000.0],
                ['Sales', 3, 74333.33],
            ],
        },
        commonMistakes: [
            'Using WHERE instead of HAVING for aggregate conditions',
            'Using HAVING without GROUP BY (valid but rare)',
            'Not knowing the SQL execution order',
            'Putting HAVING before GROUP BY',
        ],
        interviewQuestions: [
            'What is the difference between WHERE and HAVING?',
            'Can you use HAVING without GROUP BY?',
            'What is the SQL clause execution order?',
            'Can HAVING reference column aliases?',
        ],
        exercises: [
            'Find departments with average salary above 80000.',
            'Find job titles held by more than 1 employee.',
            'Combine WHERE and HAVING in a single query.',
        ],
    },
];

export default beginnerTopics;
