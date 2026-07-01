import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const lines = ['RAGHAV SENTHIL KUMAR', 'A FILM BY DATA & CODE'];

const CurtainIntro = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1500);
    const t2 = setTimeout(() => setPhase(2), 2600);
    const t3 = setTimeout(() => {
      onComplete?.();
    }, 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background-dark"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left curtain panel */}
          <motion.div
            className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-velvet via-velvet to-background-dark"
            initial={{ x: 0 }}
            animate={phase === 1 ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          {/* Right curtain panel */}
          <motion.div
            className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-velvet via-velvet to-background-dark"
            initial={{ x: 0 }}
            animate={phase === 1 ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />

          <div className="relative z-10 text-center px-6">
            <motion.p
              className="scene-label text-accent text-xs mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              NOW SHOWING
            </motion.p>
            <motion.h1
              className="font-display text-3xl md:text-5xl text-bone tracking-wide"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.05em' }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              {lines[0]}
            </motion.h1>
            <motion.p
              className="scene-label text-ash text-[10px] md:text-xs mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              {lines[1]}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CurtainIntro;
