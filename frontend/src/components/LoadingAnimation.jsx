import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const shimmerBar = (width = '100%', height = '12px') => (
  <div
    className="shimmer rounded-lg bg-gray-200 dark:bg-gray-700/50"
    style={{ width, height }}
  />
);

const analysisSteps = [
  'Parsing code structure...',
  'Identifying functions and variables...',
  'Analyzing logic flow...',
  'Computing complexity...',
  'Generating optimizations...',
  'Preparing explanation...',
];

export default function LoadingAnimation() {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % analysisSteps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Status indicator */}
      <motion.div
        variants={cardVariants}
        className="flex items-center gap-4 p-4 rounded-2xl border border-primary-200/50 dark:border-primary-500/20 bg-primary-50/50 dark:bg-primary-500/5 backdrop-blur-xl"
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          </div>
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -inset-1 rounded-xl bg-primary-500/20 blur-sm"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
            Analyzing your code...
          </p>
          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-primary-500/70 dark:text-primary-400/70 mt-0.5"
          >
            {analysisSteps[stepIndex]}
          </motion.p>
        </div>

        {/* Pulsing dots */}
        <div className="ml-auto flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full bg-primary-500"
            />
          ))}
        </div>
      </motion.div>

      {/* Skeleton: Summary */}
      <motion.div
        variants={cardVariants}
        className="rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg shadow-black/5 dark:shadow-black/20"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="shimmer w-8 h-8 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
          <div className="shimmer w-24 h-5 rounded-lg bg-gray-200 dark:bg-gray-700/50" />
        </div>
        <div className="space-y-2.5">
          {shimmerBar('100%', '10px')}
          {shimmerBar('90%', '10px')}
          {shimmerBar('75%', '10px')}
        </div>
      </motion.div>

      {/* Skeleton: Functions table */}
      <motion.div
        variants={cardVariants}
        className="rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg shadow-black/5 dark:shadow-black/20"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="shimmer w-8 h-8 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
          <div className="shimmer w-28 h-5 rounded-lg bg-gray-200 dark:bg-gray-700/50" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-4 mb-3">
            {shimmerBar('30%', '10px')}
            {shimmerBar('60%', '10px')}
          </div>
        ))}
      </motion.div>

      {/* Skeleton: Complexity */}
      <motion.div
        variants={cardVariants}
        className="rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg shadow-black/5 dark:shadow-black/20"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="shimmer w-8 h-8 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
          <div className="shimmer w-32 h-5 rounded-lg bg-gray-200 dark:bg-gray-700/50" />
        </div>
        <div className="flex gap-4">
          <div className="shimmer w-32 h-10 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
          <div className="shimmer w-32 h-10 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
        </div>
      </motion.div>
    </motion.div>
  );
}
