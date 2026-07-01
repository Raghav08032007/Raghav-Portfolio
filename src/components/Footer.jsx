import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-light dark:bg-background-dark border-t border-gray-200 dark:border-accent/10 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-3">
        <span className="scene-label text-accent/60 text-[9px]">THE END</span>
        <p className="text-gray-500 dark:text-ash text-sm font-light">
          &copy; {new Date().getFullYear()} Raghav Senthil Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
