import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, PenTool } from 'lucide-react';
import SceneHeading from './SceneHeading';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 className="w-6 h-6 text-accent" />,
      reel: "REEL A",
      skills: ["Python", "JavaScript", "C++", "HTML/CSS", "SQL"]
    },
    {
      title: "ML / Data Science",
      icon: <Database className="w-6 h-6 text-accent" />,
      reel: "REEL B",
      skills: ["Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "TensorFlow"]
    },
    {
      title: "Tools & Technologies",
      icon: <PenTool className="w-6 h-6 text-accent" />,
      reel: "REEL C",
      skills: ["Git & GitHub", "Jupyter Notebook", "VS Code", "React", "Tailwind CSS"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -10 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="skills" className="py-28 relative bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SceneHeading number="03" title="The Toolkit" subtitle="Equipment used on set, from language fundamentals to the machine learning stack." />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ perspective: 1200 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, rotateX: 4 }}
              data-cursor-text="ZOOM"
              className="group relative bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-accent/10 hover:border-accent/50 transition-colors duration-300 overflow-hidden"
            >
              <div className="absolute top-4 right-5 scene-label text-[9px] text-accent/40 group-hover:text-accent/80 transition-colors">{category.reel}</div>
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                {category.icon}
              </div>
              <h3 className="font-display text-xl text-gray-900 dark:text-bone mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-gray-100 dark:bg-background-dark text-gray-700 dark:text-bone/80 border border-transparent dark:border-accent/10 rounded-md text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
