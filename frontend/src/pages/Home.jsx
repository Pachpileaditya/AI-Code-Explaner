import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiCode, HiSparkles } from 'react-icons/hi';
import CodeEditor from '../components/CodeEditor';
import ActionButtons from '../components/ActionButtons';
import ExplanationCard from '../components/ExplanationCard';
import LoadingAnimation from '../components/LoadingAnimation';
import { explainCode } from '../services/api';

const SAMPLE_CODE = `def fibonacci(n):
    """Calculate the nth Fibonacci number using dynamic programming."""
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

def binary_search(arr, target):
    """Perform binary search on a sorted array."""
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`;

export default function Home() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState('python');
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState(null);

  const handleExplain = async () => {
    if (!code?.trim()) {
      toast.error('Please enter some code first');
      return;
    }
    setLoading(true);
    setExplanation(null);
    try {
      const data = await explainCode(language, code);
      setExplanation(data);
      toast.success('Code analysis complete!');
    } catch (err) {
      toast.error(err.message || 'Failed to explain code');
    } finally {
      setLoading(false);
    }
  };

  const handleOptimize = async () => {
    if (!code?.trim()) {
      toast.error('Please enter some code first');
      return;
    }
    setLoading(true);
    setExplanation(null);
    try {
      const data = await explainCode(language, code);
      setExplanation(data);
      toast.success('Optimization analysis complete!');
    } catch (err) {
      toast.error(err.message || 'Failed to optimize code');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setExplanation(null);
    toast('Editor cleared', { icon: '🗑️' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
          Code{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-500">
            Explainer
          </span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-2xl">
          Paste your code below and let AI break it down — functions, logic flow, complexity analysis, and optimization suggestions.
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left column: Editor + Actions */}
        <div className="space-y-5">
          <CodeEditor
            value={code}
            onChange={(val) => setCode(val || '')}
            language={language}
            onLanguageChange={setLanguage}
          />
          <ActionButtons
            onExplain={handleExplain}
            onOptimize={handleOptimize}
            onClear={handleClear}
            code={code}
            explanation={explanation}
            loading={loading}
          />
        </div>

        {/* Right column: Explanation or Loading or Empty */}
        <div>
          {loading && <LoadingAnimation />}
          {!loading && explanation && <ExplanationCard data={explanation} />}
          {!loading && !explanation && <EmptyState />}
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="flex flex-col items-center justify-center h-full min-h-[400px] rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700/50 bg-white/40 dark:bg-dark-800/20 backdrop-blur-xl p-8"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-6"
      >
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/10 flex items-center justify-center">
            <HiCode className="w-10 h-10 text-primary-500/60" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -inset-2 rounded-2xl bg-primary-500/10 blur-lg"
          />
        </div>
      </motion.div>

      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
        Ready to Analyze
      </h3>
      <p className="text-sm text-gray-400 dark:text-gray-500 text-center max-w-xs mb-4">
        Write or paste your code in the editor, then click{' '}
        <span className="text-primary-500 font-medium">Explain Code</span> to get
        AI-powered insights.
      </p>
      <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
        <HiSparkles className="w-3.5 h-3.5 text-primary-400" />
        <span>Powered by AI</span>
      </div>
    </motion.div>
  );
}
