import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceCertifications from './components/ExperienceCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CinematicCursor from './components/CinematicCursor';
import CurtainIntro from './components/CurtainIntro';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('theme');
    if (savedMode) {
      setIsDarkMode(savedMode === 'dark');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Lock scroll during the curtain intro
  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden';
  }, [introDone]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans relative">
      <CurtainIntro onComplete={() => setIntroDone(true)} />
      <CinematicCursor />
      <div className="film-grain" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />

      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceCertifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
