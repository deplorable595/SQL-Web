/**
 * QuizPage - MCQ quiz with instant feedback, score tracking, and local leaderboard
 */
import { useState, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import quizData from '../data/quizData';

const levelConfig = {
    beginner: { label: 'Beginner', color: '#10b981', gradient: 'linear-gradient(135deg, #10b981, #059669)', icon: '🌱' },
    intermediate: { label: 'Intermediate', color: '#3b82f6', gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)', icon: '🔥' },
    advanced: { label: 'Advanced', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', icon: '🚀' },
};

export default function QuizPage() {
    const { quizScores, saveScore } = useApp();
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [answers, setAnswers] = useState([]);

    const questions = selectedLevel ? quizData[selectedLevel] : [];
    const question = questions[currentQ];

    // Start a quiz
    const startQuiz = useCallback((level) => {
        setSelectedLevel(level);
        setCurrentQ(0);
        setSelected(null);
        setShowAnswer(false);
        setScore(0);
        setFinished(false);
        setAnswers([]);
    }, []);

    // Select an answer
    const handleSelect = useCallback((optionIdx) => {
        if (showAnswer) return;
        setSelected(optionIdx);
        setShowAnswer(true);
        const isCorrect = optionIdx === question.correct;
        if (isCorrect) setScore((s) => s + 1);
        setAnswers((prev) => [...prev, { questionId: question.id, selected: optionIdx, correct: question.correct, isCorrect }]);
    }, [showAnswer, question]);

    // Next question
    const nextQuestion = useCallback(() => {
        if (currentQ + 1 >= questions.length) {
            const finalScore = score;
            saveScore(selectedLevel, finalScore, questions.length);
            setFinished(true);
        } else {
            setCurrentQ((q) => q + 1);
            setSelected(null);
            setShowAnswer(false);
        }
    }, [currentQ, questions.length, score, saveScore, selectedLevel]);

    // Back to level selection
    const goBack = useCallback(() => {
        setSelectedLevel(null);
        setFinished(false);
        setCurrentQ(0);
    }, []);

    // === Level Selection ===
    if (!selectedLevel) {
        return (
            <div className="animate-fadeInUp">
                <div style={{ marginBottom: '32px' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
                        🧠 SQL <span className="gradient-text">Quiz</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Test your SQL knowledge with 10 questions per level. Scores are saved locally.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '40px' }}>
                    {Object.entries(levelConfig).map(([key, config]) => {
                        const scores = quizScores[key] || [];
                        const best = scores.reduce((b, s) => (s.percentage > (b?.percentage || 0) ? s : b), null);
                        return (
                            <div key={key} className="glass-card" style={{ padding: '28px' }}>
                                <div
                                    style={{
                                        width: '52px', height: '52px', borderRadius: '14px',
                                        background: config.gradient, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.4rem', marginBottom: '16px',
                                    }}
                                >
                                    {config.icon}
                                </div>
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>{config.label} Quiz</h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                                    10 questions • {scores.length} attempt{scores.length !== 1 ? 's' : ''}
                                </p>
                                {best && (
                                    <div style={{ fontSize: '0.8rem', color: config.color, marginBottom: '12px', fontWeight: 600 }}>
                                        Best: {best.score}/{best.total} ({best.percentage}%)
                                    </div>
                                )}
                                <button onClick={() => startQuiz(key)} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    <span>{scores.length > 0 ? 'Retake Quiz' : 'Start Quiz'}</span>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* Leaderboard */}
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>📊 Your Score History</h2>
                    {Object.entries(quizScores).length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No quiz attempts yet. Start a quiz above!</p>
                    ) : (
                        Object.entries(quizScores).map(([level, scores]) => (
                            <div key={level} style={{ marginBottom: '16px' }}>
                                <h3 style={{ fontSize: '0.9rem', color: levelConfig[level]?.color, marginBottom: '8px', fontWeight: 600 }}>
                                    {levelConfig[level]?.label || level}
                                </h3>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {scores.slice(-5).map((s, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                padding: '8px 14px', borderRadius: 'var(--radius-sm)',
                                                background: 'var(--bg-surface)', border: '1px solid var(--border-color)',
                                                fontSize: '0.8rem',
                                            }}
                                        >
                                            <span style={{ fontWeight: 600, color: s.percentage >= 70 ? '#10b981' : s.percentage >= 40 ? '#f59e0b' : '#f43f5e' }}>
                                                {s.score}/{s.total}
                                            </span>
                                            <span style={{ color: 'var(--text-muted)', marginLeft: '6px' }}>
                                                ({s.percentage}%)
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    // === Finished ===
    if (finished) {
        const pct = Math.round((score / questions.length) * 100);
        const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : pct >= 40 ? '📚' : '💪';
        const message = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good job!' : pct >= 40 ? 'Keep practicing!' : 'Don\'t give up!';

        return (
            <div className="animate-fadeInUp" style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{emoji}</div>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>{message}</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '30px' }}>
                    You scored <strong style={{ color: levelConfig[selectedLevel].color }}>{score}/{questions.length}</strong> ({pct}%)
                </p>

                {/* Score progress ring */}
                <div style={{ width: '140px', height: '140px', margin: '0 auto 30px', position: 'relative' }}>
                    <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                        <circle cx="18" cy="18" r="16" fill="none" stroke="var(--border-color)" strokeWidth="2" />
                        <circle
                            cx="18" cy="18" r="16" fill="none"
                            stroke={levelConfig[selectedLevel].color}
                            strokeWidth="2"
                            strokeDasharray={`${pct} ${100 - pct}`}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dasharray 1s ease' }}
                        />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700 }}>
                        {pct}%
                    </div>
                </div>

                {/* Review answers */}
                <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto 30px' }}>
                    {answers.map((a, i) => (
                        <div
                            key={i}
                            style={{
                                padding: '12px 16px', marginBottom: '8px',
                                borderRadius: 'var(--radius-sm)',
                                background: a.isCorrect ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)',
                                border: `1px solid ${a.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'}`,
                                fontSize: '0.85rem',
                            }}
                        >
                            <span style={{ marginRight: '8px' }}>{a.isCorrect ? '✅' : '❌'}</span>
                            Q{i + 1}: {questions[i].question}
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button onClick={() => startQuiz(selectedLevel)} className="btn-primary">
                        <span>Retake Quiz</span>
                    </button>
                    <button onClick={goBack} className="btn-secondary">
                        All Quizzes
                    </button>
                </div>
            </div>
        );
    }

    // === Active Quiz ===
    const config = levelConfig[selectedLevel];
    const progressPct = Math.round(((currentQ + 1) / questions.length) * 100);

    return (
        <div className="animate-fadeIn" key={`${selectedLevel}-${currentQ}`}>
            {/* Progress */}
            <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <button onClick={goBack} className="btn-secondary" style={{ fontSize: '0.8rem', padding: '6px 14px' }}>
                        ← Back
                    </button>
                    <span style={{ fontSize: '0.85rem', color: config.color, fontWeight: 600 }}>
                        {config.label} Quiz
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {currentQ + 1}/{questions.length}
                    </span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progressPct}%`, background: config.color }} />
                </div>
            </div>

            {/* Question */}
            <div
                style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '20px',
                }}
            >
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '24px' }}>
                    {question.question}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {question.options.map((opt, i) => {
                        let cls = 'quiz-option';
                        if (showAnswer) {
                            if (i === question.correct) cls += ' correct';
                            else if (i === selected && i !== question.correct) cls += ' incorrect';
                        } else if (i === selected) {
                            cls += ' selected';
                        }
                        return (
                            <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={showAnswer}>
                                <span style={{ fontWeight: 600, marginRight: '10px', color: 'var(--text-muted)' }}>
                                    {String.fromCharCode(65 + i)}.
                                </span>
                                {opt}
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {showAnswer && (
                    <div
                        style={{
                            marginTop: '20px', padding: '14px 18px',
                            borderRadius: 'var(--radius-sm)',
                            background: selected === question.correct ? 'rgba(16, 185, 129, 0.06)' : 'rgba(244, 63, 94, 0.06)',
                            border: `1px solid ${selected === question.correct ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)'}`,
                            fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6,
                        }}
                        className="animate-fadeIn"
                    >
                        <strong style={{ color: selected === question.correct ? '#10b981' : '#f43f5e' }}>
                            {selected === question.correct ? '✅ Correct!' : '❌ Incorrect'}
                        </strong>
                        <br />
                        {question.explanation}
                    </div>
                )}
            </div>

            {/* Score & Next */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Score: <strong style={{ color: '#10b981' }}>{score}</strong> / {currentQ + (showAnswer ? 1 : 0)}
                </span>
                {showAnswer && (
                    <button onClick={nextQuestion} className="btn-primary">
                        <span>{currentQ + 1 < questions.length ? 'Next Question →' : 'See Results →'}</span>
                    </button>
                )}
            </div>
        </div>
    );
}
