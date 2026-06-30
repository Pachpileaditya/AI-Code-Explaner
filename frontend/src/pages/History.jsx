import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiClock, HiSearch, HiX } from 'react-icons/hi';
import HistoryCard from '../components/HistoryCard';
import ExplanationCard from '../components/ExplanationCard';
import { getHistory, deleteHistory } from '../services/api';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getHistory();
      setHistory(Array.isArray(data) ? data : []);
    } catch {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHistory(id);
      setHistory((prev) => prev.filter((item) => item.id !== id));
      if (selectedItem?.id === id) setSelectedItem(null);
      toast.success('History entry deleted');
    } catch {
      toast.error('Failed to delete entry');
    }
  };

  const filtered = history.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.code?.toLowerCase().includes(q) ||
      item.codePreview?.toLowerCase().includes(q) ||
      item.language?.toLowerCase().includes(q) ||
      item.summary?.toLowerCase().includes(q)
    );
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-500">
            History
          </span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
          Browse your past code explanations and revisit insights.
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <div className="relative max-w-md">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-dark-800/60 border border-gray-200 dark:border-gray-700/30 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 backdrop-blur-xl transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <HiX className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="shimmer rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 p-5 h-40"
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-6"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/10 flex items-center justify-center">
              <HiClock className="w-10 h-10 text-primary-500/60" />
            </div>
          </motion.div>
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {search ? 'No matching entries' : 'No history yet'}
          </h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 text-center max-w-xs">
            {search
              ? 'Try adjusting your search terms.'
              : 'Start by explaining some code on the Home page. Your explanations will appear here.'}
          </p>
        </motion.div>
      )}

      {/* History grid */}
      {!loading && filtered.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <HistoryCard
                key={item.id || i}
                item={item}
                index={i}
                onClick={() => setSelectedItem(item)}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-gray-700/30 shadow-2xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors z-10"
              >
                <HiX className="w-5 h-5" />
              </button>

              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  Code Explanation
                </h2>
                <p className="text-sm text-gray-400">
                  {selectedItem.language} •{' '}
                  {new Date(
                    selectedItem.createdAt || selectedItem.date
                  ).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>

              {/* Code preview */}
              <div className="mb-5 p-4 rounded-xl bg-gray-50 dark:bg-dark-800/60 border border-gray-200/50 dark:border-gray-700/30">
                <pre className="text-xs font-mono text-gray-600 dark:text-gray-400 overflow-x-auto whitespace-pre-wrap">
                  {selectedItem.code}
                </pre>
              </div>

              <ExplanationCard
                data={{
                  summary: selectedItem.summary,
                  functions: selectedItem.functions,
                  logic: selectedItem.logic,
                  complexity: selectedItem.complexity,
                  optimizedCode: selectedItem.optimizedCode,
                  warnings: selectedItem.warnings,
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
