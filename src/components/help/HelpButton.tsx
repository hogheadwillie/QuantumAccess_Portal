import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { HelpSystem } from './HelpSystem';

export const HelpButton: React.FC = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Keyboard shortcut to open help
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === '/') {
        event.preventDefault();
        setIsHelpOpen(true);
      }
      if (event.key === 'Escape' && isHelpOpen) {
        setIsHelpOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isHelpOpen]);

  return (
    <>
      {/* Floating Help Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsHelpOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors"
        title="Help & User Guide (Ctrl + /)"
      >
        <HelpCircle className="w-6 h-6" />
      </motion.button>

      {/* Help System Modal */}
      <AnimatePresence>
        {isHelpOpen && (
          <HelpSystem
            isOpen={isHelpOpen}
            onClose={() => setIsHelpOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};