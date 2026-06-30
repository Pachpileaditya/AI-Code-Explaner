import React from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'framer-motion';
import { HiCode, HiChevronDown } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';

const LANGUAGES = [
  { value: 'python', label: 'Python', color: 'text-blue-400' },
  { value: 'javascript', label: 'JavaScript', color: 'text-yellow-400' },
];

export default function CodeEditor({ value, onChange, language, onLanguageChange }) {
  const { isDark } = useTheme();

  const handleEditorMount = (editor) => {
    editor.updateOptions({
      minimap: { enabled: false },
      fontSize: 14,
      lineHeight: 22,
      padding: { top: 16, bottom: 16 },
      scrollBeyondLastLine: false,
      smoothScrolling: true,
      cursorBlinking: 'smooth',
      cursorSmoothCaretAnimation: 'on',
      renderLineHighlight: 'all',
      bracketPairColorization: { enabled: true },
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
      fontLigatures: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/30 bg-white dark:bg-dark-800/60 backdrop-blur-xl shadow-xl shadow-black/5 dark:shadow-black/20"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/30 bg-gray-50/50 dark:bg-dark-900/40">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          <div className="flex items-center gap-1.5 ml-3 text-gray-400 dark:text-gray-500">
            <HiCode className="w-4 h-4" />
            <span className="text-xs font-medium">Editor</span>
          </div>
        </div>

        {/* Language selector */}
        <div className="relative">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="appearance-none bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium pl-3 pr-8 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          <HiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Editor */}
      <div className="monaco-editor-container">
        <Editor
          height="500px"
          language={language}
          theme={isDark ? 'vs-dark' : 'light'}
          value={value}
          onChange={onChange}
          onMount={handleEditorMount}
          loading={
            <div className="flex items-center justify-center h-[500px] bg-gray-50 dark:bg-dark-900">
              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-5 h-5 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
                <span className="text-sm">Loading editor...</span>
              </div>
            </div>
          }
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineHeight: 22,
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            wordWrap: 'on',
          }}
        />
      </div>
    </motion.div>
  );
}
