# SQL Mastery — Interactive SQL Learning Platform

A complete, production-ready SQL learning website built with React + Vite. Everything runs **100% client-side** — no backend, no paid APIs, no accounts required.

![SQL Mastery](https://img.shields.io/badge/SQL-Mastery-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

- **31 Comprehensive Lessons** across Beginner, Intermediate & Advanced levels
- **Live SQL Playground** powered by sql.js (SQLite in browser)
- **Interactive Quizzes** — 30 MCQ questions with instant feedback
- **Progress Dashboard** — Track completed topics, quiz scores, bookmarks
- **SQL Cheatsheet** — Quick reference with JOIN diagrams & execution order
- **Search** — Instantly find any topic
- **Bookmarks** — Save topics for quick access
- **Dark Theme** — Modern, clean UI designed for developers
- **Fully Responsive** — Works on desktop, tablet, and mobile
- **No Backend** — All data stored in LocalStorage

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI Framework |
| Vite 8 | Build Tool |
| Tailwind CSS 4 | Styling |
| React Router 7 | Client-side routing |
| sql.js | SQLite in browser |
| LocalStorage | Progress persistence |

## 📁 Project Structure

```
src/
├── assets/           # Static assets
├── components/       # Reusable UI components
│   ├── Layout.jsx    # Main layout with sidebar + topbar
│   ├── Sidebar.jsx   # Navigation sidebar
│   └── SearchBar.jsx # Topic search
├── context/
│   └── AppContext.jsx # Global state management
├── data/
│   ├── beginnerTopics.js     # 15 beginner lessons
│   ├── intermediateTopics.js # 8 intermediate lessons
│   ├── advancedTopics.js     # 8 advanced lessons
│   ├── topics.js             # Combined index + search
│   └── quizData.js           # 30 quiz questions
├── pages/
│   ├── HomePage.jsx       # Landing page
│   ├── TopicPage.jsx      # Individual lesson page
│   ├── PlaygroundPage.jsx # SQL editor + executor
│   ├── QuizPage.jsx       # MCQ quiz system
│   ├── CheatsheetPage.jsx # Quick reference
│   └── DashboardPage.jsx  # Progress tracking
├── utils/
│   ├── storage.js    # LocalStorage operations
│   └── sqlEngine.js  # sql.js wrapper
├── App.jsx           # Router setup
├── main.jsx          # Entry point
└── index.css         # Global styles + Tailwind
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone or download the project
cd Project

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign up (free)
3. Click "New Project" → Import your GitHub repo
4. Vercel auto-detects Vite — just click "Deploy"
5. Done! Your site is live.

**Or use Vercel CLI:**

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign up (free)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy site"

### Important: SPA Routing Fix

For client-side routing to work on refresh, add this file:

**For Vercel** — create `vercel.json` in root:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**For Netlify** — create `public/_redirects`:
```
/* /index.html 200
```

## 📚 Curriculum

### Beginner (15 topics)
What is SQL, DBMS vs RDBMS, SQL Syntax, Data Types, CREATE TABLE, INSERT, SELECT, WHERE, ORDER BY, LIMIT, UPDATE, DELETE, Aggregate Functions, GROUP BY, HAVING

### Intermediate (8 topics)
JOINs, Subqueries, Nested Queries, Views, Indexes, Constraints, Stored Procedures, Triggers

### Advanced (8 topics)
Window Functions, CTE (WITH), Transactions, ACID Properties, Normalization, Query Optimization, Execution Plans, Partitioning

## 📝 License

This project is open source and free to use.
