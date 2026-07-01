import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar = ({ toggleDarkMode, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', num: '01' },
    { name: 'About', href: '#about', num: '02' },
    { name: 'Skills', href: '#skills', num: '03' },
    { name: 'Projects', href: '#projects', num: '04' },
    { name: 'Experience & Certifications', href: '#experience-certifications', num: '05' },
    { name: 'Contact', href: '#contact', num: '06' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(link => link.href.substring(1));
      let current = 'hero';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-surface-light/90 dark:bg-background-dark/85 backdrop-blur-md border-b border-accent/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#hero" data-cursor-text="HOME" className="magnetic font-display text-2xl font-bold text-accent tracking-tighter flex items-baseline gap-1">
              RSP<span className="text-gray-900 dark:text-bone">.</span>
              <span className="scene-label hidden sm:inline text-[8px] text-ash ml-2 tracking-widest">DIR. CUT</span>
            </a>
          </div>

          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  data-cursor-text={link.num}
                  className={cn(
                    "magnetic px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors flex items-center gap-1.5",
                    activeSection === link.href.substring(1)
                      ? "text-accent bg-accent/10"
                      : "text-gray-600 dark:text-bone/60 hover:text-accent dark:hover:text-accent"
                  )}
                >
                  <span className="scene-label text-[9px] opacity-50">{link.num}</span>
                  {link.name}
                </a>
              ))}
              <button
                onClick={toggleDarkMode}
                data-cursor-text="TOGGLE"
                className="magnetic ml-3 p-2.5 rounded-full bg-gray-200 dark:bg-surface-dark border border-transparent dark:border-accent/20 text-gray-600 dark:text-accent hover:text-accent transition-colors focus:outline-none"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-200 dark:bg-surface-dark text-gray-600 dark:text-accent hover:text-accent transition-colors focus:outline-none"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-bone hover:text-accent focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-surface-light dark:bg-background-dark border-b border-accent/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium",
                  activeSection === link.href.substring(1)
                    ? "text-accent bg-accent/10"
                    : "text-gray-600 dark:text-bone/70 hover:text-accent"
                )}
              >
                <span className="scene-label text-[10px] text-accent/60">{link.num}</span>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
