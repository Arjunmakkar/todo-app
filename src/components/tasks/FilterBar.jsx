import { useState } from 'react'
import { SlidersHorizontal, ChevronDown, Plus } from 'lucide-react'
import { useStore } from '../../store'
import { clsx } from '../../utils/helpers'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'high', label: '🔴 High' },
  { id: 'medium', label: '🟡 Medium' },
  { id: 'low', label: '🔵 Low' },
]

export default function FilterBar() {
  const { setAddModalOpen } = useStore()
  const [activeFilter, setActiveFilter] = useState('all')

  return (
    <div className="flex items-center justify-between mb-4 gap-2">
      {/* Priority filter pills */}
      <div className="flex items-center gap-1 flex-wrap">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            className={clsx(
              'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
              activeFilter === id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700',
            )}
            onClick={() => setActiveFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Add task shortcut */}
      <button
        className="btn-primary text-xs px-3 py-1.5 flex-shrink-0"
        onClick={() => setAddModalOpen(true)}
      >
        <Plus size={13} strokeWidth={2.5} />
        <span className="hidden sm:inline">Add Task</span>
      </button>
    </div>
  )
}
