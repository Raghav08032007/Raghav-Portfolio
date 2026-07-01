import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, Building2 } from 'lucide-react';
import { Linkedin } from './Icons';
import SceneHeading from './SceneHeading';

import internshipImg from '../assets/certificates/internship-certificate.jpg';
import aiFoundationsImg from '../assets/certificates/ai-foundations-certificate.png';
import cImg from '../assets/certificates/mastering-c-certificate.jpg';

const certificates = [
  {
    title: "Machine Learning Internship Certificate",
    issuer: "SkillCraft Technology",
    type: "Internship Certificate",
    date: "July 03, 2025",
    image: internshipImg,
    certificateUrl: internshipImg,
    linkedInUrl: "https://www.linkedin.com/posts/raghav-sp-062164338_internship-skillcrafttechnologies-learningbydoing-activity-7346362096080560128-fn_z",
    skills: ["Machine Learning", "Python", "Data Preprocessing", "Model Training"]
  },
  {
    title: "AI Foundations",
    issuer: "OpenAI Academy",
    type: "Course Certificate",
    date: "June 18, 2026",
    image: aiFoundationsImg,
    certificateUrl: aiFoundationsImg,
    linkedInUrl: "",
    skills: ["Artificial Intelligence", "AI Foundations", "Prompt Engineering"]
  },
  {
    title: "Cloud Computing",
    issuer: "Simplilearn",
    type: "Course Certificate",
    date: "2025",
    image: cImg,
    certificateUrl: cImg,
    linkedInUrl: "https://www.linkedin.com/posts/raghav-sp-062164338_cloudcomputing-simplilearn-linkedinlearning-activity-7465237591819304961-y6Cb",
    skills: ["Cloud Computing", "Infrastructure", "Cloud Architecture"]
  },
  {
    title: "Mastering C",
    issuer: "Add issuer name",
    type: "Course Certificate",
    date: "Add date from certificate",
    image: cImg,
    certificateUrl: cImg,
    linkedInUrl: "https://www.linkedin.com/posts/raghav-sp-062164338_milestone-unlocked-c-programming-certification-activity-7418525316106874880-KmGJ",
    skills: ["C Programming", "Problem Solving", "Programming Logic"]
  }
];

const ExperienceCertifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -8 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
  };

  const internshipCerts = certificates.filter(c => c.type === "Internship Certificate");
  const courseCerts = certificates.filter(c => c.type === "Course Certificate");

  const renderCertificateCard = (cert, index) => (
    <motion.div
      variants={itemVariants}
      key={index}
      whileHover={{ y: -8 }}
      data-cursor-text="VIEW"
      className="relative bg-surface-light dark:bg-background-dark rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-accent/10 flex flex-col h-full hover:border-accent/50 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)] transition-all duration-300 group"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <span className="scene-label text-[10px] text-accent mb-2 block">
            {cert.type}
          </span>
          <h4 className="font-display text-xl text-gray-900 dark:text-bone">
            {cert.title}
          </h4>
        </div>

        <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-ash mb-6">
          <span className="flex items-center gap-2 font-medium">
            <Building2 className="w-4 h-4 text-accent" /> {cert.issuer}
          </span>
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" /> {cert.date}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {cert.skills.map((skill, i) => (
            <span key={i} className="text-xs font-medium text-accent font-mono bg-accent/10 px-2 py-1 rounded">
              {skill}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-accent/10 flex gap-3">
          <a
            href={cert.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-accent/10 hover:bg-accent hover:text-background-dark text-accent px-4 py-2.5 rounded-xl font-medium transition-colors text-sm"
          >
            <Award size={18} /> View Certificate
          </a>

          {cert.linkedInUrl && (
            <a
              href={cert.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-500/10 hover:bg-blue-600 text-blue-500 dark:text-blue-400 dark:hover:text-white px-4 py-2.5 rounded-xl transition-colors text-sm"
              title="View on LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="experience-certifications" className="py-28 bg-white dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SceneHeading number="05" title="Experience & Certifications" />

        <div className="mb-16">
          <h3 className="font-display text-2xl text-gray-900 dark:text-bone mb-8 flex items-center gap-3">
            <Briefcase className="text-accent" /> Internship Certificate
          </h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ perspective: 1200 }}
          >
            {internshipCerts.map(renderCertificateCard)}
          </motion.div>
        </div>

        <div>
          <h3 className="font-display text-2xl text-gray-900 dark:text-bone mb-8 flex items-center gap-3">
            <Award className="text-accent" /> Course Completion Certificates
          </h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ perspective: 1200 }}
          >
            {courseCerts.map(renderCertificateCard)}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceCertifications;
