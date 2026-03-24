import { motion, AnimatePresence } from 'framer-motion'
import {
  Sun, Calendar, CheckCircle2, Tag, Inbox,
  BarChart2, Flame, Plus, ChevronDown, X
} from 'lucide-react'
import { useStore } from '../../store'
import { clsx } from '../../utils/helpers'

const NAV_ITEMS = [
  { id: 'today',     label: 'Today',     icon: Sun,          shortcut: '1' },
  { id: 'upcoming',  label: 'Upcoming',  icon: Calendar,     shortcut: '2' },
  { id: 'completed', label: 'Completed', icon: CheckCircle2, shortcut: '3' },
  { id: 'all',       label: 'All Tasks', icon: Inbox,        shortcut: null },
]

export default function Sidebar() {
  const {
    activeView, setActiveView,
    categories, tasks,
    streak, sidebarOpen, toggleSidebar,
    setAddModalOpen,
    getStats,
  } = useStore()

  const stats = getStats()

  const categoryTaskCount = (catId) =>
    tasks.filter((t) => t.categoryId === catId && !t.completed).length

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* Mobile overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
          />

          <motion.aside
            className="fixed lg:relative z-40 lg:z-auto h-full w-64 flex flex-col
                       bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800
                       overflow-hidden"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          >
            {/* Logo */}
            <div className="flex items-center justify-between px-4 h-14 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <CheckCircle2 size={14} className="text-white" strokeWidth={2.5} />
                </div>
                <span className="font-semibold text-sm tracking-tight">Daily</span>
              </div>
              <button className="btn-ghost lg:hidden" onClick={toggleSidebar}>
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-6">
              {/* Quick add */}
              <button
                className="w-full btn-primary justify-center"
                onClick={() => setAddModalOpen(true)}
              >
                <Plus size={15} strokeWidth={2.5} />
                New Task
                <kbd className="ml-auto text-indigo-300 text-xs font-mono">N</kbd>
              </button>

              {/* Today progress */}
              {stats.today > 0 && (
                <motion.div
                  className="bg-indigo-50 dark:bg-indigo-950/50 rounded-xl p-3 space-y-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-indigo-700 dark:text-indigo-300">Today's Progress</span>
                    <span className="text-indigo-500 font-mono">{stats.todayDone}/{stats.today}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.percent}%` }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    />
                  </div>
                  <p className="text-xs text-indigo-400 dark:text-indigo-500">
                    {stats.percent === 100 ? '🎉 All done!' : `${100 - stats.percent}% remaining`}
                  </p>
                </motion.div>
              )}

              {/* Nav */}
              <nav className="space-y-0.5">
                {NAV_ITEMS.map(({ id, label, icon: Icon, shortcut }) => {
                  const count = id === 'today'
                    ? tasks.filter((t) => !t.completed && !t.dueDate).length + stats.today
                    : id === 'upcoming'
                    ? tasks.filter((t) => !t.completed && t.dueDate).length
                    : id === 'completed'
                    ? tasks.filter((t) => t.completed).length
                    : tasks.filter((t) => !t.completed).length

                  return (
                    <button
                      key={id}
                      className={clsx('sidebar-link w-full', activeView === id && 'active')}
                      onClick={() => setActiveView(id)}
                    >
                      <Icon size={16} strokeWidth={activeView === id ? 2.5 : 2} />
                      <span>{label}</span>
                      <div className="ml-auto flex items-center gap-2">
                        {count > 0 && (
                          <span className={clsx(
                            'text-xs font-mono tabular-nums',
                            activeView === id ? 'text-indigo-500' : 'text-zinc-400'
                          )}>
                            {count}
                          </span>
                        )}
                        {shortcut && (
                          <kbd className="hidden lg:inline text-xs text-zinc-300 dark:text-zinc-600 font-mono">
                            {shortcut}
                          </kbd>
                        )}
                      </div>
                    </button>
                  )
                })}
              </nav>

              {/* Categories */}
              <div>
                <div className="flex items-center justify-between mb-1 px-1">
                  <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-wider">
                    Categories
                  </span>
                  <Tag size={12} className="text-zinc-300 dark:text-zinc-700" />
                </div>
                <div className="space-y-0.5">
                  {categories.map((cat) => {
                    const viewId = `category:${cat.id}`
                    const count = categoryTaskCount(cat.id)
                    return (
                      <button
                        key={cat.id}
                        className={clsx('sidebar-link w-full', activeView === viewId && 'active')}
                        onClick={() => setActiveView(viewId)}
                      >
                        <span className="text-base leading-none">{cat.icon}</span>
                        <span>{cat.name}</span>
                        {count > 0 && (
                          <span className="ml-auto text-xs font-mono text-zinc-400">{count}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Streak footer */}
            <div className="p-3 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2 px-2 py-1.5">
                <span className={clsx('text-xl', streak.current > 0 && 'animate-fire')}>🔥</span>
                <div>
                  <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {streak.current} day streak
                  </p>
                  <p className="text-xs text-zinc-400">Best: {streak.best} days</p>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
