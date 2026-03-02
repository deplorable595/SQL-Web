/**
 * LocalStorage utility functions for SQL Mastery
 * Handles progress tracking, quiz scores, and bookmarks
 */

const STORAGE_KEYS = {
    COMPLETED_TOPICS: 'sqlmastery_completed_topics',
    QUIZ_SCORES: 'sqlmastery_quiz_scores',
    BOOKMARKS: 'sqlmastery_bookmarks',
};

// ===== Helper =====
function getItem(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch {
        return fallback;
    }
}

function setItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('LocalStorage write failed:', e);
    }
}

// ===== Completed Topics =====
export function getCompletedTopics() {
    return getItem(STORAGE_KEYS.COMPLETED_TOPICS, []);
}

export function markTopicCompleted(topicId) {
    const completed = getCompletedTopics();
    if (!completed.includes(topicId)) {
        completed.push(topicId);
        setItem(STORAGE_KEYS.COMPLETED_TOPICS, completed);
    }
    return completed;
}

export function unmarkTopicCompleted(topicId) {
    const completed = getCompletedTopics().filter((id) => id !== topicId);
    setItem(STORAGE_KEYS.COMPLETED_TOPICS, completed);
    return completed;
}

export function isTopicCompleted(topicId) {
    return getCompletedTopics().includes(topicId);
}

// ===== Quiz Scores =====
export function getQuizScores() {
    return getItem(STORAGE_KEYS.QUIZ_SCORES, {});
}

export function saveQuizScore(level, score, total) {
    const scores = getQuizScores();
    const entry = {
        score,
        total,
        percentage: Math.round((score / total) * 100),
        date: new Date().toISOString(),
    };

    if (!scores[level]) {
        scores[level] = [];
    }
    scores[level].push(entry);
    setItem(STORAGE_KEYS.QUIZ_SCORES, scores);
    return scores;
}

export function getBestQuizScore(level) {
    const scores = getQuizScores();
    if (!scores[level] || scores[level].length === 0) return null;
    return scores[level].reduce((best, s) =>
        s.percentage > (best?.percentage || 0) ? s : best
        , null);
}

// ===== Bookmarks =====
export function getBookmarks() {
    return getItem(STORAGE_KEYS.BOOKMARKS, []);
}

export function toggleBookmark(topicId) {
    const bookmarks = getBookmarks();
    const idx = bookmarks.indexOf(topicId);
    if (idx === -1) {
        bookmarks.push(topicId);
    } else {
        bookmarks.splice(idx, 1);
    }
    setItem(STORAGE_KEYS.BOOKMARKS, bookmarks);
    return bookmarks;
}

export function isBookmarked(topicId) {
    return getBookmarks().includes(topicId);
}

// ===== Progress Calculation =====
export function getProgressByLevel(topics) {
    const completed = getCompletedTopics();
    const levels = {};

    topics.forEach((t) => {
        if (!levels[t.level]) {
            levels[t.level] = { total: 0, completed: 0 };
        }
        levels[t.level].total++;
        if (completed.includes(t.id)) {
            levels[t.level].completed++;
        }
    });

    return levels;
}

export function getOverallProgress(topics) {
    const completed = getCompletedTopics();
    if (topics.length === 0) return 0;
    const done = topics.filter((t) => completed.includes(t.id)).length;
    return Math.round((done / topics.length) * 100);
}
