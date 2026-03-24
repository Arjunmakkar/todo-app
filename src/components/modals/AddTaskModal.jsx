import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Calendar, Flag } from 'lucide-react'
import { useStore } from '../../store'
import { PRIORITY_CONFIG, clsx } from '../../utils/helpers'
import { format } from 'date-fns'

export default function AddTaskModal() {
  const { addModalOpen, setAddModalOpen, addTask, categories } = useStore()
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [priority, setPriority] = useState('medium')
  const [categoryId, setCategoryId] = useState(null)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (addModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setTitle('')
      setPriority('medium')
      setCategoryId(null)
      setDueDate(format(new Date(), 'yyyy-MM-dd'))
    }
  }, [addModalOpen])

  if (!addModalOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTask({ title: title.trim(), dueDate, priority, categoryId })
    setTitle('')
  }

  return (
    <div className="modal-overlay" onClick={() => setAddModalOpen(false)}>
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">New Task</h2>
              <button type="button" className="btn-ghost" onClick={() => setAddModalOpen(false)}>
                <X size={16} />
              </button>
            </div>

            {/* Title input */}
            <input
              ref={inputRef}
              type="text"
              className="input-field text-base font-medium mb-3"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* Quick options row */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Due date */}
              <label className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-100 dark:bg-zinc-800 
                                rounded-lg text-xs text-zinc-600 dark:text-zinc-400 cursor-pointer
                                hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                <Calendar size={12} />
                <input
                  type="date"
                  className="bg-transparent outline-none text-xs w-28"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </label>

              {/* Priority */}
              {['high', 'medium', 'low'].map((p) => {
                const cfg = PRIORITY_CONFIG[p]
                return (
                  <button
                    key={p}
                    type="button"
                    className={clsx(
                      'px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1',
                      priority === p
                        ? `${cfg.bg} ${cfg.color}`
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700',
                    )}
                    onClick={() => setPriority(p)}
                  >
                    <span className={clsx('w-1.5 h-1.5 rounded-full', cfg.dot)} />
                    {cfg.label}
                  </button>
                )
              })}
            </div>

            {/* Category */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={clsx(
                    'tag-pill border transition-all text-xs',
                    categoryId === cat.id
                      ? 'text-white border-transparent'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border-transparent hover:border-zinc-300',
                  )}
                  style={categoryId === cat.id ? { backgroundColor: cat.color } : {}}
                  onClick={() => setCategoryId(categoryId === cat.id ? null : cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 
                          border-t border-zinc-100 dark:border-zinc-800">
            <p className="text-xs text-zinc-400">
              Press <kbd className="px-1 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-500 font-mono">↵</kbd> to add
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="px-3 py-1.5 text-sm text-zinc-500 hover:text-zinc-700 transition-colors"
                onClick={() => setAddModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={!title.trim()}
              >
                Add Task
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
