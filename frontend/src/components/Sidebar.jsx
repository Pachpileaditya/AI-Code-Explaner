import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHome, HiClock, HiInformationCircle } from 'react-icons/hi';
import { HiCode } from 'react-icons/hi';

const sidebarLinks = [
  { to: '/', label: 'Home', icon: HiHome },
  { to: '/history', label: 'History', icon: HiClock },
  { to: '/about', label: 'About', icon: HiInformationCircle },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <motion.aside
      initial={false}
      animate={{
        x: typeof window !== 'undefined' && window.innerWidth < 1024
          ? isOpen ? 0 : -280
          : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`
        fixed top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)]
        bg-white/80 dark:bg-dark-800/60 backdrop-blur-xl
        border-r border-gray-200/50 dark:border-gray-700/30
        flex flex-col
        lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
    >
      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="mb-6 px-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Navigation
          </p>
        </div>

        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500/10 to-primary-600/5 text-primary-600 dark:text-primary-400 shadow-sm border border-primary-500/10'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`p-1.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-500/15 text-primary-500'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom section */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/30">
        <div className="px-3 py-3 rounded-xl bg-gradient-to-br from-primary-500/5 to-primary-600/10 border border-primary-500/10">
          <div className="flex items-center gap-2 mb-1">
            <HiCode className="w-4 h-4 text-primary-500" />
            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">
              AI Powered
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Paste any code to get instant AI-powered explanations.
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
