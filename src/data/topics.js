/**
 * Topics Index - Combines all topic levels into a single export
 */
import beginnerTopics from './beginnerTopics';
import intermediateTopics from './intermediateTopics';
import advancedTopics from './advancedTopics';

export const allTopics = [...beginnerTopics, ...intermediateTopics, ...advancedTopics];

export { beginnerTopics, intermediateTopics, advancedTopics };

/**
 * Get a topic by its ID
 */
export function getTopicById(id) {
    return allTopics.find((t) => t.id === id) || null;
}

/**
 * Get topics by level
 */
export function getTopicsByLevel(level) {
    return allTopics.filter((t) => t.level === level).sort((a, b) => a.order - b.order);
}

/**
 * Search topics by query string
 */
export function searchTopics(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return allTopics.filter(
        (t) =>
            t.title.toLowerCase().includes(q) ||
            t.explanation.toLowerCase().includes(q) ||
            t.id.toLowerCase().includes(q)
    );
}

/**
 * Get the next topic from the current one
 */
export function getNextTopic(currentId) {
    const idx = allTopics.findIndex((t) => t.id === currentId);
    return idx >= 0 && idx < allTopics.length - 1 ? allTopics[idx + 1] : null;
}

/**
 * Get the previous topic from the current one
 */
export function getPrevTopic(currentId) {
    const idx = allTopics.findIndex((t) => t.id === currentId);
    return idx > 0 ? allTopics[idx - 1] : null;
}
