import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, Search, Moon, Sun, Bell, X, Keyboard } from 'lucide-react'
import { useStore } from '../../store'
import { KEYBOARD_SHORTCUTS } from '../../utils/helpers'

export default function Topbar() {
  const { searchQuery, setSearchQuery, darkMode, toggleDarkMode, toggleSidebar } = useStore()
  const [showShortcuts, setShowShortcuts] = useState(false)

  const VIEW_TITLES = {
    today: "Today",
    upcoming: "Upcoming",
    completed: "Completed",
    all: "All Tasks",
  }

  const { activeView } = useStore()
  const title = activeView.startsWith('category:')
    ? useStore.getState().categories.find((c) => c.id === activeView.split(':')[1])?.name || 'Category'
    : VIEW_TITLES[activeView] || 'Tasks'

  return (
    <>
      <header className="h-14 border-b border-zinc-200 dark:border-zinc-800 
                         bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm
                         flex items-center gap-3 px-4 sticky top-0 z-20">
        {/* Menu toggle */}
        <button className="btn-ghost" onClick={toggleSidebar}>
          <Menu size={18} />
        </button>

        {/* Title */}
        <h1 className="font-semibold text-sm text-zinc-800 dark:text-zinc-200 hidden sm:block min-w-max">
          {title}
        </h1>

        {/* Search */}
        <div className="flex-1 max-w-md mx-auto relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          />
          <input
            id="search-input"
            type="text"
            placeholder="Search tasks…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-8 pr-8 h-8 text-xs"
          />
          {searchQuery && (
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 btn-ghost p-0.5"
              onClick={() => setSearchQuery('')}
            >
              <X size={12} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1">
          {/* Shortcuts hint */}
          <button
            className="btn-ghost hidden lg:flex"
            onClick={() => setShowShortcuts(true)}
            title="Keyboard shortcuts"
          >
            <Keyboard size={16} />
          </button>

          {/* Dark mode */}
          <button className="btn-ghost" onClick={toggleDarkMode} title="Toggle dark mode (D)">
            {darkMode
              ? <Sun size={16} />
              : <Moon size={16} />
            }
          </button>
        </div>
      </header>

      {/* Keyboard shortcuts modal */}
      {showShortcuts && (
        <div className="modal-overlay" onClick={() => setShowShortcuts(false)}>
          <motion.div
            className="modal-content p-6 max-w-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Keyboard Shortcuts</h3>
              <button className="btn-ghost" onClick={() => setShowShortcuts(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="space-y-2">
              {KEYBOARD_SHORTCUTS.map(({ key, meta, description }) => (
                <div key={key} className="flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">{description}</span>
                  <div className="flex items-center gap-1">
                    {meta && (
                      <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-mono">
                        ⌘
                      </kbd>
                    )}
                    <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-mono uppercase">
                      {key}
                    </kbd>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}
