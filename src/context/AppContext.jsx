/**
 * AppContext - Global state management using React Context
 * Manages: completed topics, bookmarks, quiz scores, sidebar state, search
 */
import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
    getCompletedTopics,
    markTopicCompleted,
    unmarkTopicCompleted,
    getBookmarks,
    toggleBookmark as toggleBookmarkStorage,
    getQuizScores,
    saveQuizScore,
} from '../utils/storage';
import { allTopics } from '../data/topics';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    // State
    const [completedTopics, setCompletedTopics] = useState(() => getCompletedTopics());
    const [bookmarks, setBookmarks] = useState(() => getBookmarks());
    const [quizScores, setQuizScores] = useState(() => getQuizScores());
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Toggle topic completion
    const toggleTopicComplete = useCallback((topicId) => {
        if (completedTopics.includes(topicId)) {
            const updated = unmarkTopicCompleted(topicId);
            setCompletedTopics([...updated]);
        } else {
            const updated = markTopicCompleted(topicId);
            setCompletedTopics([...updated]);
        }
    }, [completedTopics]);

    // Toggle bookmark
    const toggleBookmark = useCallback((topicId) => {
        const updated = toggleBookmarkStorage(topicId);
        setBookmarks([...updated]);
    }, []);

    // Save quiz score
    const saveScore = useCallback((level, score, total) => {
        const updated = saveQuizScore(level, score, total);
        setQuizScores({ ...updated });
    }, []);

    // Progress calculations
    const progress = useMemo(() => {
        const levels = { beginner: { total: 0, done: 0 }, intermediate: { total: 0, done: 0 }, advanced: { total: 0, done: 0 } };
        allTopics.forEach((t) => {
            if (levels[t.level]) {
                levels[t.level].total++;
                if (completedTopics.includes(t.id)) levels[t.level].done++;
            }
        });
        const totalDone = completedTopics.filter((id) => allTopics.some((t) => t.id === id)).length;
        const overall = allTopics.length > 0 ? Math.round((totalDone / allTopics.length) * 100) : 0;
        return { levels, overall, totalDone, totalTopics: allTopics.length };
    }, [completedTopics]);

    const value = useMemo(() => ({
        completedTopics,
        bookmarks,
        quizScores,
        sidebarOpen,
        searchQuery,
        progress,
        toggleTopicComplete,
        toggleBookmark,
        saveScore,
        setSidebarOpen,
        setSearchQuery,
    }), [completedTopics, bookmarks, quizScores, sidebarOpen, searchQuery, progress, toggleTopicComplete, toggleBookmark, saveScore]);

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}

export default AppContext;
