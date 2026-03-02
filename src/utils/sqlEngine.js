/**
 * SQL.js Engine Wrapper
 * Initializes SQLite in browser with sample data
 */

let db = null;

// Sample database creation SQL
const SAMPLE_DB_SQL = `
-- Create Employees table
CREATE TABLE IF NOT EXISTS employees (
  id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT UNIQUE,
  department_id INTEGER,
  salary REAL,
  hire_date TEXT,
  job_title TEXT
);

-- Create Departments table
CREATE TABLE IF NOT EXISTS departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  budget REAL
);

-- Create Projects table
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  department_id INTEGER,
  start_date TEXT,
  end_date TEXT,
  status TEXT
);

-- Create Employee_Projects table (many-to-many)
CREATE TABLE IF NOT EXISTS employee_projects (
  employee_id INTEGER,
  project_id INTEGER,
  role TEXT,
  PRIMARY KEY (employee_id, project_id)
);

-- Insert Departments
INSERT INTO departments VALUES (1, 'Engineering', 'San Francisco', 500000);
INSERT INTO departments VALUES (2, 'Marketing', 'New York', 300000);
INSERT INTO departments VALUES (3, 'Human Resources', 'Chicago', 200000);
INSERT INTO departments VALUES (4, 'Finance', 'Boston', 400000);
INSERT INTO departments VALUES (5, 'Sales', 'Los Angeles', 350000);

-- Insert Employees
INSERT INTO employees VALUES (1, 'Alice', 'Johnson', 'alice@company.com', 1, 95000, '2020-01-15', 'Senior Developer');
INSERT INTO employees VALUES (2, 'Bob', 'Smith', 'bob@company.com', 1, 85000, '2021-03-20', 'Developer');
INSERT INTO employees VALUES (3, 'Charlie', 'Williams', 'charlie@company.com', 2, 72000, '2019-07-10', 'Marketing Manager');
INSERT INTO employees VALUES (4, 'Diana', 'Brown', 'diana@company.com', 3, 68000, '2022-01-05', 'HR Specialist');
INSERT INTO employees VALUES (5, 'Eve', 'Davis', 'eve@company.com', 1, 110000, '2018-11-30', 'Lead Engineer');
INSERT INTO employees VALUES (6, 'Frank', 'Miller', 'frank@company.com', 4, 92000, '2020-06-15', 'Financial Analyst');
INSERT INTO employees VALUES (7, 'Grace', 'Wilson', 'grace@company.com', 2, 75000, '2021-09-01', 'Content Strategist');
INSERT INTO employees VALUES (8, 'Henry', 'Moore', 'henry@company.com', 5, 88000, '2019-04-22', 'Sales Manager');
INSERT INTO employees VALUES (9, 'Iris', 'Taylor', 'iris@company.com', 1, 98000, '2020-08-10', 'Senior Developer');
INSERT INTO employees VALUES (10, 'Jack', 'Anderson', 'jack@company.com', 5, 65000, '2022-05-18', 'Sales Representative');
INSERT INTO employees VALUES (11, 'Karen', 'Thomas', 'karen@company.com', 4, 78000, '2021-02-14', 'Accountant');
INSERT INTO employees VALUES (12, 'Leo', 'Jackson', 'leo@company.com', 3, 62000, '2022-11-01', 'HR Assistant');
INSERT INTO employees VALUES (13, 'Mia', 'White', 'mia@company.com', 2, 81000, '2020-10-05', 'SEO Specialist');
INSERT INTO employees VALUES (14, 'Noah', 'Harris', 'noah@company.com', 1, 105000, '2019-01-20', 'DevOps Engineer');
INSERT INTO employees VALUES (15, 'Olivia', 'Clark', 'olivia@company.com', 5, 70000, '2021-07-30', 'Sales Representative');

-- Insert Projects
INSERT INTO projects VALUES (1, 'Website Redesign', 1, '2024-01-01', '2024-06-30', 'Active');
INSERT INTO projects VALUES (2, 'Mobile App', 1, '2024-03-15', '2024-12-31', 'Active');
INSERT INTO projects VALUES (3, 'Brand Campaign', 2, '2024-02-01', '2024-05-31', 'Completed');
INSERT INTO projects VALUES (4, 'Employee Portal', 3, '2024-04-01', '2024-09-30', 'Active');
INSERT INTO projects VALUES (5, 'Budget Analysis', 4, '2024-01-15', '2024-03-31', 'Completed');

-- Insert Employee-Project assignments
INSERT INTO employee_projects VALUES (1, 1, 'Lead Developer');
INSERT INTO employee_projects VALUES (2, 1, 'Frontend Developer');
INSERT INTO employee_projects VALUES (5, 2, 'Project Lead');
INSERT INTO employee_projects VALUES (9, 2, 'Backend Developer');
INSERT INTO employee_projects VALUES (14, 2, 'DevOps');
INSERT INTO employee_projects VALUES (3, 3, 'Campaign Manager');
INSERT INTO employee_projects VALUES (7, 3, 'Content Creator');
INSERT INTO employee_projects VALUES (13, 3, 'SEO Lead');
INSERT INTO employee_projects VALUES (4, 4, 'Project Manager');
INSERT INTO employee_projects VALUES (12, 4, 'Data Entry');
INSERT INTO employee_projects VALUES (6, 5, 'Lead Analyst');
INSERT INTO employee_projects VALUES (11, 5, 'Support Analyst');
`;

/**
 * Initialize the SQL.js database
 */
export async function initDatabase() {
    try {
        // initSqlJs is loaded globally via CDN script tag in index.html
        const SQL = await window.initSqlJs({
            locateFile: (file) => `https://sql.js.org/dist/${file}`,
        });
        db = new SQL.Database();
        db.run(SAMPLE_DB_SQL);
        return true;
    } catch (error) {
        console.error('Failed to initialize SQL.js:', error);
        throw error;
    }
}

/**
 * Execute a SQL query and return results
 * @param {string} sql - The SQL query to execute
 * @returns {{ columns: string[], values: any[][], rowsAffected: number } | { error: string }}
 */
export function executeQuery(sql) {
    if (!db) {
        return { error: 'Database not initialized. Please wait for loading.' };
    }

    try {
        const results = db.exec(sql);

        if (results.length === 0) {
            // Could be an INSERT/UPDATE/DELETE statement
            const changes = db.getRowsModified();
            return {
                columns: [],
                values: [],
                rowsAffected: changes,
                message: changes > 0
                    ? `Query executed successfully. ${changes} row(s) affected.`
                    : 'Query executed successfully. No rows returned.',
            };
        }

        // Return the first result set
        return {
            columns: results[0].columns,
            values: results[0].values,
            rowsAffected: 0,
        };
    } catch (error) {
        return { error: error.message };
    }
}

/**
 * Reset the database to its initial state
 */
export function resetDatabase() {
    if (db) {
        db.close();
    }
    return initDatabase();
}

/**
 * Check if the database is ready
 */
export function isDatabaseReady() {
    return db !== null;
}
