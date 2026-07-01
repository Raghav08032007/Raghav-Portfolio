import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import SceneHeading from './SceneHeading';

const About = () => {
  return (
    <section id="about" className="py-28 bg-gray-50 dark:bg-surface-dark relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SceneHeading number="02" title="About the Lead" />

        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          <motion.div
            className="w-full lg:w-1/3 flex justify-center"
            initial={{ opacity: 0, x: -40, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1000 }}
          >
            <div className="relative group" data-cursor-text="FRAME">
              <div className="absolute -inset-3 border border-accent/30 rounded-2xl scale-105 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-3 left-3 scene-label text-[9px] text-accent z-20">TAKE 01</div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/70 via-transparent to-transparent z-10 rounded-2xl" />
              <img
                src={profileImg}
                alt="Raghav Senthil Kumar"
                className="w-72 h-auto object-cover rounded-2xl shadow-2xl shadow-black/50 grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                onError={(e) => {
                  e.target.src = 'https://ui-avatars.com/api/?name=Raghav+Senthil+Kumar&size=512&background=D4AF37&color=0B0A08';
                }}
              />
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-2/3"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-surface-light dark:bg-background-dark/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 dark:border-accent/10">
              <h3 className="font-display text-3xl text-gray-900 dark:text-bone mb-4">
                Aspiring ML Engineer
              </h3>

              <div className="flex items-center gap-2 text-gray-500 dark:text-ash mb-6 font-medium scene-label text-xs">
                <MapPin size={16} className="text-accent" />
                <span>Chennai, India</span>
              </div>

              <p className="text-gray-600 dark:text-bone/70 leading-relaxed mb-6 font-light">
                I am a passionate B.Tech Computer Science Engineering student with a deep interest in artificial intelligence and machine learning. My journey involves exploring data patterns, building predictive models, and constantly expanding my toolkit to solve complex real-world problems.
              </p>

              <p className="text-gray-600 dark:text-bone/70 leading-relaxed mb-8 font-light">
                Currently, I am focusing on supervised and unsupervised learning techniques, natural language processing, and putting theory into practice through hands-on projects.
              </p>

              <h4 className="text-xl font-semibold text-gray-900 dark:text-bone mb-4 flex items-center gap-2 font-display">
                <GraduationCap className="text-accent" /> Education
              </h4>

              <div className="relative border-l-2 border-accent/20 ml-3 pl-6 pb-2">
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1 shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
                <h5 className="font-semibold text-gray-900 dark:text-bone text-lg">B.Tech in Computer Science Engineering</h5>
                <p className="text-accent font-medium mb-1 scene-label text-xs mt-1">ONGOING</p>
                <p className="text-gray-600 dark:text-ash text-sm font-light">Focusing on Machine Learning, Data Science, and core computer science fundamentals.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
