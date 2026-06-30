import React from 'react';
import { motion } from 'framer-motion';
import {
  HiCode,
  HiChip,
  HiLightningBolt,
  HiCube,
  HiShieldCheck,
  HiGlobe,
  HiDatabase,
  HiSparkles,
} from 'react-icons/hi';
import {
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiDocker,
} from 'react-icons/si';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const techStack = [
  {
    title: 'Frontend',
    icon: SiReact,
    color: 'from-cyan-500 to-blue-500',
    shadow: 'shadow-cyan-500/20',
    items: ['React 19', 'Vite 6', 'Tailwind CSS 3', 'Framer Motion', 'Monaco Editor'],
  },
  {
    title: 'Backend',
    icon: SiSpringboot,
    color: 'from-green-500 to-emerald-500',
    shadow: 'shadow-green-500/20',
    items: ['Spring Boot 3', 'Java 21', 'Spring AI', 'PostgreSQL', 'REST API'],
  },
  {
    title: 'AI & Infra',
    icon: HiChip,
    color: 'from-purple-500 to-pink-500',
    shadow: 'shadow-purple-500/20',
    items: ['Google Gemini API', 'Docker Compose', 'Nginx', 'CI/CD Pipeline', 'JSON Parsing'],
  },
];

const features = [
  {
    icon: HiCode,
    title: 'Multi-Language Support',
    description: 'Analyze Python, JavaScript, Java, C++, Go, Rust, and TypeScript.',
    color: 'bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400',
  },
  {
    icon: HiLightningBolt,
    title: 'Instant Analysis',
    description: 'Get function breakdowns, logic flow, and complexity in seconds.',
    color: 'bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400',
  },
  {
    icon: HiCube,
    title: 'Code Optimization',
    description: 'Receive AI-powered suggestions for cleaner, faster code.',
    color: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: HiShieldCheck,
    title: 'Best Practice Warnings',
    description: 'Detect anti-patterns, security issues, and code smells.',
    color: 'bg-red-100 dark:bg-red-500/15 text-red-600 dark:text-red-400',
  },
  {
    icon: HiDatabase,
    title: 'History Tracking',
    description: 'All your past explanations saved and searchable.',
    color: 'bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400',
  },
  {
    icon: HiGlobe,
    title: 'Beautiful UI',
    description: 'Modern glassmorphism design with dark/light mode support.',
    color: 'bg-cyan-100 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
  },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto"
    >
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-600 dark:text-primary-400 text-xs font-semibold mb-6"
        >
          <HiSparkles className="w-3.5 h-3.5" />
          AI-Powered Developer Tool
        </motion.div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
          <span className="text-gray-900 dark:text-white">Understand Any </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400">
            Code Instantly
          </span>
        </h1>

        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          AI Code Explainer uses advanced AI to break down code into clear explanations.
          Get function analysis, logic flow, complexity insights, and optimization
          suggestions — all in one place.
        </p>
      </motion.div>

      {/* Tech Stack */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center"
        >
          Built With Modern Tech
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techStack.map((stack) => {
            const Icon = stack.icon;
            return (
              <motion.div
                key={stack.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg ${stack.shadow} transition-shadow hover:shadow-xl`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stack.color} flex items-center justify-center mb-4 shadow-lg ${stack.shadow}`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {stack.title}
                </h3>
                <ul className="space-y-2">
                  {stack.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Architecture */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center"
        >
          How It Works
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-8 shadow-lg"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {[
              { step: '1', title: 'Paste Code', desc: 'Write or paste your code into the Monaco editor', icon: HiCode },
              { step: '2', title: 'AI Analyzes', desc: 'Gemini AI parses and understands your code', icon: HiChip },
              { step: '3', title: 'Get Insights', desc: 'Receive detailed breakdown with optimizations', icon: HiLightningBolt },
            ].map((item, i) => {
              const StepIcon = item.icon;
              return (
                <React.Fragment key={item.step}>
                  <div className="flex flex-col items-center text-center max-w-xs">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-3 shadow-lg shadow-primary-500/25">
                      <StepIcon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-xs font-bold text-primary-500 uppercase tracking-wider mb-1">
                      Step {item.step}
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block text-gray-300 dark:text-gray-600 text-2xl">
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </motion.section>

      {/* Features */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center"
        >
          Features
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`p-2.5 rounded-xl ${feature.color} inline-flex mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Footer section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center py-8 border-t border-gray-200/50 dark:border-gray-700/30"
      >
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Built with ❤️ using React, Spring Boot, and Google Gemini AI
        </p>
      </motion.div>
    </motion.div>
  );
}
