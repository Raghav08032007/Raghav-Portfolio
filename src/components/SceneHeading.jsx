import React from 'react';
import { motion } from 'framer-motion';

const SceneHeading = ({ number, title, subtitle, align = 'center' }) => {
  return (
    <motion.div
      className={`mb-16 ${align === 'center' ? 'text-center mx-auto' : 'text-left'}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span className="scene-label text-accent text-[10px] md:text-xs">SCENE {number}</span>
        <span className="h-px w-10 bg-accent/50" />
      </div>
      <h2 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-bone tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-600 dark:text-ash max-w-2xl mx-auto font-light">{subtitle}</p>
      )}
      <div className={`w-16 h-px bg-gradient-to-r from-accent to-transparent mt-6 ${align === 'center' ? 'mx-auto' : ''}`} />
    </motion.div>
  );
};

export default SceneHeading;
