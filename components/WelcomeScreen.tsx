'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function WelcomeScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Hide welcome screen after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]"
        >
          <div className="text-center">
            {/* Welcome text with stagger animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4">
                Welcome
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p className="text-xl sm:text-2xl text-sky-400">
                to my portfolio
              </p>
            </motion.div>

            {/* Animated line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mx-auto mt-8 h-1 w-32 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full"
            />

            {/* Rotating loader */}
            <motion.div
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              transition={{ 
                opacity: { duration: 0.5, delay: 1.2 },
                rotate: { duration: 2, delay: 1.2, repeat: Infinity, ease: "linear" }
              }}
              className="mt-8"
            >
              <div className="w-12 h-12 mx-auto border-4 border-sky-400 border-t-transparent rounded-full" />
            </motion.div>
          </div>

          {/* Particles effect */}
          {isMounted && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(20)].map((_, i) => {
                const randomX = Math.random() * 100;
                const randomY = Math.random() * 100;
                const randomDelay = Math.random() * 2;
                const randomRepeatDelay = Math.random() * 3;
                
                return (
                  <motion.div
                    key={i}
                    initial={{ 
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                    }}
                    transition={{ 
                      duration: 2,
                      delay: randomDelay,
                      repeat: Infinity,
                      repeatDelay: randomRepeatDelay
                    }}
                    className="absolute w-2 h-2 bg-sky-400 rounded-full"
                    style={{
                      left: `${randomX}%`,
                      top: `${randomY}%`,
                    }}
                  />
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
