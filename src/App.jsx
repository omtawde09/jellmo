import React from 'react';
import ChatPage from './pages/ChatPage';
import { GooeyText } from './components/ui/gooey-text-morphing';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import LandingPage from './pages/LandingPage';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isChatStarted, setIsChatStarted] = useState(false);

  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    // Splash screen timer
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4200); // 4.2s to show Jellmo + buffer

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          >
            <div className="h-[300px] w-full max-w-4xl">
              <GooeyText
                texts={["Welcome", "to", "Jellmo"]}
                morphTime={1}
                cooldownTime={0.5}
                loop={false}
                textClassName="text-6xl md:text-8xl text-gray-900"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isChatStarted ? (
        <ChatPage />
      ) : (
        <LandingPage onStartChat={() => setIsChatStarted(true)} />
      )}
    </>
  );
}

export default App;
