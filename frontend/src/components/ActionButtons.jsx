import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  HiSparkles,
  HiLightningBolt,
  HiTrash,
  HiClipboardCopy,
  HiCheck,
  HiDownload,
} from 'react-icons/hi';

export default function ActionButtons({
  onExplain,
  onOptimize,
  onClear,
  code,
  explanation,
  loading,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  const handleDownload = () => {
    if (!explanation) return;

    const sections = [];
    if (explanation.summary) sections.push(`# Summary\n${explanation.summary}`);
    if (explanation.functions?.length) {
      sections.push(
        `# Functions\n${explanation.functions.map((f) => `- **${f.name}**: ${f.purpose}`).join('\n')}`
      );
    }
    if (explanation.logic) sections.push(`# Logic Flow\n${explanation.logic}`);
    if (explanation.complexity) {
      sections.push(
        `# Complexity\n- Time: ${explanation.complexity.time || 'N/A'}\n- Space: ${explanation.complexity.space || 'N/A'}`
      );
    }
    if (explanation.optimizedCode)
      sections.push(`# Optimized Code\n\`\`\`\n${explanation.optimizedCode}\n\`\`\``);
    if (explanation.warnings?.length) {
      sections.push(
        `# Warnings\n${explanation.warnings.map((w) => `- ⚠️ ${w}`).join('\n')}`
      );
    }

    const content = `# AI Code Explanation\n\n${sections.join('\n\n---\n\n')}`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'code-explanation.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Explanation downloaded!');
  };

  const buttonBase =
    'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-wrap gap-3"
    >
      {/* Explain Code - Primary */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onExplain}
        disabled={loading || !code?.trim()}
        className={`${buttonBase} bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40`}
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <HiSparkles className="w-4 h-4" />
        )}
        {loading ? 'Analyzing...' : 'Explain Code'}
      </motion.button>

      {/* Optimize Code - Secondary */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOptimize}
        disabled={loading || !code?.trim()}
        className={`${buttonBase} bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700`}
      >
        <HiLightningBolt className="w-4 h-4 text-amber-500" />
        Optimize
      </motion.button>

      {/* Copy Code */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCopy}
        disabled={!code?.trim()}
        className={`${buttonBase} bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700`}
      >
        {copied ? (
          <HiCheck className="w-4 h-4 text-green-500" />
        ) : (
          <HiClipboardCopy className="w-4 h-4" />
        )}
        {copied ? 'Copied!' : 'Copy'}
      </motion.button>

      {/* Download Explanation */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleDownload}
        disabled={!explanation}
        className={`${buttonBase} bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700`}
      >
        <HiDownload className="w-4 h-4" />
        Download
      </motion.button>

      {/* Clear */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClear}
        disabled={loading || (!code?.trim() && !explanation)}
        className={`${buttonBase} text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 border border-red-200 dark:border-red-500/20`}
      >
        <HiTrash className="w-4 h-4" />
        Clear
      </motion.button>
    </motion.div>
  );
}
