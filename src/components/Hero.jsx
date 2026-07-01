import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Play } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import HeroScene from './HeroScene';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden relative bg-background-dark">
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <div className="absolute inset-0 bg-spotlight pointer-events-none" />
      <div className="absolute inset-0 bg-vignette pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-background-dark to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background-dark to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.p
          className="scene-label text-accent text-xs text-center mb-6 animate-flicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          STARRING
        </motion.p>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl text-bone leading-[0.95] tracking-tight">
            Raghav Senthil
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-light to-accent">Kumar</span>
          </h1>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-4 my-8"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <span className="h-px w-12 bg-accent/60" />
          <p className="scene-label text-ash text-[11px] md:text-sm whitespace-nowrap">
            ML ENGINEER &middot; B.TECH CSE
          </p>
          <span className="h-px w-12 bg-accent/60" />
        </motion.div>

        <motion.p
          className="text-bone/70 max-w-xl mx-auto text-center mb-10 font-light leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          I enjoy building intelligent systems and solving complex problems with data.
          Let's build something amazing together.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-5 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <a
            href="#projects"
            data-cursor-text="PLAY"
            className="magnetic group relative px-9 py-4 bg-accent text-background-dark rounded-full font-semibold tracking-wide overflow-hidden flex items-center gap-2 shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:shadow-[0_0_45px_rgba(212,175,55,0.55)] transition-shadow duration-300"
          >
            <Play size={16} fill="currentColor" />
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            data-cursor-text="OPEN"
            className="magnetic px-9 py-4 bg-transparent border border-bone/30 hover:border-accent text-bone rounded-full font-medium tracking-wide transition-colors"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          className="flex items-center gap-6 mt-12 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
        >
          <a href="https://github.com/Raghav08032007" target="_blank" rel="noopener noreferrer" data-cursor-text="GITHUB" className="magnetic text-bone/50 hover:text-accent transition-colors">
            <Github size={22} />
          </a>
          <a href="https://www.linkedin.com/in/raghav-sp-062164338/" target="_blank" rel="noopener noreferrer" data-cursor-text="LINKEDIN" className="magnetic text-bone/50 hover:text-accent transition-colors">
            <Linkedin size={22} />
          </a>
          <a href="mailto:raghavsp80@gmail.com" data-cursor-text="EMAIL" className="magnetic text-bone/50 hover:text-accent transition-colors">
            <Mail size={22} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="scene-label text-ash text-[9px]">SCROLL</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-accent to-transparent"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
