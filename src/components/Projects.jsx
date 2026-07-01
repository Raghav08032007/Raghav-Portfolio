import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder, Clapperboard } from 'lucide-react';
import { Github } from './Icons';
import SceneHeading from './SceneHeading';

const Projects = () => {
  const [projectsList, setProjectsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/Raghav08032007/repos?sort=updated&per_page=100')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const formatted = data.filter(repo => !repo.fork).map(repo => ({
            title: repo.name.replace(/[-_]/g, ' '),
            description: repo.description || "A project developed by Raghav Senthil Kumar.",
            tags: repo.language ? [repo.language] : ["Code"],
            githubUrl: repo.html_url,
            demoUrl: repo.homepage || "#"
          }));
          setProjectsList(formatted);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch repos", err);
        setLoading(false);
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="projects" className="py-28 bg-gray-50 dark:bg-surface-dark relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-velvet/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SceneHeading
          number="04"
          title="Featured Productions"
          subtitle="A complete collection of all my open-source projects hosted on GitHub."
        />

        {loading ? (
          <div className="flex flex-col justify-center items-center py-24 gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              className="w-14 h-14 rounded-full border-2 border-accent/20 border-t-accent flex items-center justify-center"
            >
              <Clapperboard size={18} className="text-accent" />
            </motion.div>
            <p className="scene-label text-ash text-xs">LOADING REEL&hellip;</p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projectsList.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                data-cursor-text="OPEN"
                className="relative bg-surface-light dark:bg-background-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-accent/10 flex flex-col h-full hover:border-accent/40 hover:shadow-[0_10px_40px_rgba(212,175,55,0.12)] transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute top-4 right-5 scene-label text-[9px] text-accent/30">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="flex justify-between items-center mb-6">
                  <Folder className="w-10 h-10 text-accent" />
                  <div className="flex gap-3">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors" aria-label="GitHub Repository">
                      <Github size={20} />
                    </a>
                    {project.demoUrl && project.demoUrl !== "#" && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-xl text-gray-900 dark:text-bone mb-3 group-hover:text-accent transition-colors capitalize">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-bone/60 text-sm flex-grow mb-6 font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium text-accent font-mono bg-accent/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="https://github.com/Raghav08032007"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="GITHUB"
            className="magnetic inline-flex items-center gap-2 px-7 py-3.5 bg-surface-light dark:bg-transparent border border-gray-200 dark:border-accent/30 hover:border-accent text-gray-900 dark:text-bone rounded-full transition-colors font-medium tracking-wide"
          >
            View Full Archive <Github size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
