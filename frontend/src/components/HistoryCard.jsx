import React from 'react';
import { motion } from 'framer-motion';
import { HiTrash, HiCode, HiClock } from 'react-icons/hi';

const langColors = {
  python: { bg: 'bg-blue-100 dark:bg-blue-500/15', text: 'text-blue-600 dark:text-blue-400' },
  javascript: {
    bg: 'bg-yellow-100 dark:bg-yellow-500/15',
    text: 'text-yellow-700 dark:text-yellow-400',
  },
  java: { bg: 'bg-orange-100 dark:bg-orange-500/15', text: 'text-orange-600 dark:text-orange-400' },
  cpp: { bg: 'bg-purple-100 dark:bg-purple-500/15', text: 'text-purple-600 dark:text-purple-400' },
  go: { bg: 'bg-cyan-100 dark:bg-cyan-500/15', text: 'text-cyan-600 dark:text-cyan-400' },
  rust: { bg: 'bg-red-100 dark:bg-red-500/15', text: 'text-red-600 dark:text-red-400' },
  typescript: {
    bg: 'bg-blue-100 dark:bg-blue-500/15',
    text: 'text-blue-700 dark:text-blue-300',
  },
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

export default function HistoryCard({ item, index, onClick, onDelete }) {
  const lang = item.language?.toLowerCase() || 'python';
  const colors = langColors[lang] || langColors.python;
  const preview =
    item.codePreview ||
    item.code?.substring(0, 40) ||
    'No code preview';

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this history entry?')) {
      onDelete(item.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 100, damping: 15 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={onClick}
      className="group relative cursor-pointer rounded-2xl border border-gray-200/50 dark:border-gray-700/30 bg-white/80 dark:bg-dark-800/50 backdrop-blur-xl p-5 shadow-lg shadow-black/5 dark:shadow-black/20 hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-shadow"
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${colors.bg} ${colors.text}`}
        >
          <HiCode className="w-3 h-3" />
          {item.language || 'Python'}
        </span>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
          <HiClock className="w-3 h-3" />
          <span>{formatDate(item.createdAt || item.date)}</span>
        </div>
      </div>

      {/* Code preview */}
      <div className="mb-3 p-3 rounded-xl bg-gray-50 dark:bg-dark-900/50 border border-gray-100 dark:border-gray-800/50">
        <code className="text-xs font-mono text-gray-600 dark:text-gray-400 line-clamp-2 break-all">
          {preview}
          {(item.code?.length || 0) > 40 && '...'}
        </code>
      </div>

      {/* Summary preview */}
      {item.summary && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
          {item.summary}
        </p>
      )}

      {/* Delete button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleDelete}
        className="absolute top-3 right-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
        aria-label="Delete history entry"
      >
        <HiTrash className="w-3.5 h-3.5" />
      </motion.button>

      {/* Hover gradient border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/0 via-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:via-transparent group-hover:to-primary-500/5 transition-all pointer-events-none" />
    </motion.div>
  );
}
