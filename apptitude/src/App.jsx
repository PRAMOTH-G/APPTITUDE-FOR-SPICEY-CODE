import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import IntroBook from './components/IntroBook';
import TopicDashboard from './components/TopicDashboard';
import TopicPage from './components/TopicPage'; // We will create this next

// Wrapper component to handle the Intro Animation logic
const Home = () => {
  const [appState, setAppState] = useState('book'); // 'book', 'opening', 'zooming', 'dashboard'

  const handleBookOpen = () => {
    setAppState('opening');
    setTimeout(() => setAppState('zooming'), 1400);
    setTimeout(() => setAppState('dashboard'), 2000);
  };

  return (
    <div className="min-h-screen bg-orange-50 overflow-hidden font-sans relative">
      {/* SCENE 1: THE BOOK ANIMATION */}
      {appState !== 'dashboard' && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-700 ease-in ${appState === 'zooming' ? 'scale-[20] opacity-0 blur-md' : 'scale-100 opacity-100'}`}>
          <IntroBook onOpen={handleBookOpen} isOpening={appState === 'opening' || appState === 'zooming'} />
        </div>
      )}

      {/* SCENE 2: THE DASHBOARD */}
      {appState === 'dashboard' && (
        <div className="animate-in fade-in zoom-in duration-1000 fill-mode-forwards">
          <TopicDashboard />
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topic/:topicId" element={<TopicPage />} />
      </Routes>
    </Router>
  );
};

export default App;