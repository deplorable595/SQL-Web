/**
 * App.jsx - Main application component with routing
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import PlaygroundPage from './pages/PlaygroundPage';
import QuizPage from './pages/QuizPage';
import CheatsheetPage from './pages/CheatsheetPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/topic/:topicId" element={<TopicPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/cheatsheet" element={<CheatsheetPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
