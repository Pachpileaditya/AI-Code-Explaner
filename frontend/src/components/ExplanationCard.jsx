import React from 'react';
import { motion } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  HiLightBulb,
  HiCode,
  HiChartBar,
  HiExclamation,
  HiCog,
  HiClipboardList,
} from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

function SectionHeader({ icon: Icon, title, color }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className={`p-2 rounded-xl ${color}`}>
        <Icon className="w-4 h-4" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
    </div>
  );
}

function GlassCard({ children, className = '' }) {
  return (
    <motion.div
      variants={itemVariants}
      className={`rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-6 shadow-lg shadow-black/5 dark:shadow-black/20 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ExplanationCard({ data }) {
  const { isDark } = useTheme();

  if (!data) return null;

  const { summary, functions, logic, complexity, optimizedCode, warnings } = data;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Summary */}
      {summary && (
        <GlassCard>
          <SectionHeader
            icon={HiLightBulb}
            title="Summary"
            color="bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
          />
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
            {summary}
          </p>
        </GlassCard>
      )}

      {/* Functions */}
      {functions && functions.length > 0 && (
        <GlassCard>
          <SectionHeader
            icon={HiCode}
            title="Functions"
            color="bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700/50">
                  <th className="text-left py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400 uppercase text-xs tracking-wider">
                    Name
                  </th>
                  <th className="text-left py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400 uppercase text-xs tracking-wider">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                {functions.map((fn, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-100 dark:border-gray-800/50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
                  >
                    <td className="py-2.5 px-3">
                      <code className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-mono font-medium">
                        {fn.name}
                      </code>
                    </td>
                    <td className="py-2.5 px-3 text-gray-600 dark:text-gray-300">
                      {fn.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Logic Flow */}
      {logic && (
        <GlassCard>
          <SectionHeader
            icon={HiClipboardList}
            title="Logic Flow"
            color="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
          />
          <div className="space-y-2.5">
            {logic.split('\n').filter(Boolean).map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/10 text-primary-500 text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {step.replace(/^\d+[\.\)]\s*/, '')}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Complexity */}
      {complexity && (
        <GlassCard>
          <SectionHeader
            icon={HiChartBar}
            title="Complexity"
            color="bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400"
          />
          <div className="flex flex-wrap gap-4">
            {complexity.time && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 border border-blue-200/50 dark:border-blue-500/20">
                <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">
                  Time
                </span>
                <span className="text-sm font-bold text-blue-700 dark:text-blue-300 font-mono">
                  {complexity.time}
                </span>
              </div>
            )}
            {complexity.space && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-500/10 dark:to-pink-500/10 border border-purple-200/50 dark:border-purple-500/20">
                <span className="text-xs font-semibold text-purple-500 uppercase tracking-wider">
                  Space
                </span>
                <span className="text-sm font-bold text-purple-700 dark:text-purple-300 font-mono">
                  {complexity.space}
                </span>
              </div>
            )}
          </div>
        </GlassCard>
      )}

      {/* Optimized Code */}
      {optimizedCode && (
        <GlassCard>
          <SectionHeader
            icon={HiCog}
            title="Optimized Code"
            color="bg-teal-100 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400"
          />
          <div className="rounded-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/30">
            <SyntaxHighlighter
              language="python"
              style={isDark ? oneDark : oneLight}
              customStyle={{
                margin: 0,
                borderRadius: 0,
                fontSize: '13px',
                lineHeight: '1.6',
                padding: '16px',
              }}
              showLineNumbers
            >
              {optimizedCode}
            </SyntaxHighlighter>
          </div>
        </GlassCard>
      )}

      {/* Warnings */}
      {warnings && warnings.length > 0 && (
        <GlassCard className="border-amber-200/50 dark:border-amber-500/20">
          <SectionHeader
            icon={HiExclamation}
            title="Warnings"
            color="bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
          />
          <ul className="space-y-2">
            {warnings.map((warning, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <HiExclamation className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-300">{warning}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </motion.div>
  );
}
