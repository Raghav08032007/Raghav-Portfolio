import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import SceneHeading from './SceneHeading';

const Contact = () => {
  const cards = [
    {
      icon: <Mail size={30} />,
      label: 'Email',
      value: 'raghavsp80@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=raghavsp80@gmail.com',
      cue: 'WRITE'
    },
    {
      icon: <Linkedin size={30} />,
      label: 'LinkedIn',
      value: 'raghav-sp-062164338',
      href: 'https://www.linkedin.com/in/raghav-sp-062164338/',
      cue: 'CONNECT'
    },
    {
      icon: <Github size={30} />,
      label: 'GitHub',
      value: 'Raghav08032007',
      href: 'https://github.com/Raghav08032007',
      cue: 'EXPLORE'
    },
  ];

  return (
    <section id="contact" className="py-28 relative bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="absolute inset-0 bg-spotlight opacity-60 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SceneHeading
          number="06"
          title="Final Cut"
          subtitle="Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I'll try my best to get back to you!"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {cards.map((card, i) => (
            <motion.a
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              key={card.label}
              data-cursor-text={card.cue}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10 }}
              className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-accent/10 text-center hover:border-accent/50 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)] transition-all duration-300"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-2">
                {card.icon}
              </div>
              <div>
                <h4 className="font-display text-lg text-gray-900 dark:text-bone mb-1">{card.label}</h4>
                <span className="text-sm text-gray-600 dark:text-ash break-all">
                  {card.value}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
