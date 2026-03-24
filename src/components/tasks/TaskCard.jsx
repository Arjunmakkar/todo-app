import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  CheckCircle2, Circle, GripVertical, Calendar,
  Clock, ChevronDown, ChevronUp, Tag, Trash2,
  Flag, MoreHorizontal, Edit2,
} from 'lucide-react'
import { useStore } from '../../store'
import { PRIORITY_CONFIG, formatDueDate, isOverdue, clsx } from '../../utils/helpers'
import { format, parseISO } from 'date-fns'

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask, setEditingTask, categories, toggleSubtask } = useStore()
  const [expanded, setExpanded] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const priority = PRIORITY_CONFIG[task.priority]
  const category = categories.find((c) => c.id === task.categoryId)
  const dueLabel = formatDueDate(task.dueDate, task.dueTime)
  const overdue = isOverdue(task.dueDate, task.completed)
  const subtasksDone = task.subtasks.filter((s) => s.completed).length
  const hasSubtasks = task.subtasks.length > 0

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: isDragging ? 0.4 : 1, y: 0, scale: isDragging ? 0.98 : 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.96 }}
      transition={{ duration: 0.18 }}
      className={clsx('task-card group relative', task.completed && 'completed')}
      onClick={() => setEditingTask(task)}
    >
      <div className="flex items-start gap-3">
        {/* Drag handle */}
        <button
          {...attributes}
          {...listeners}
          className="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity 
                     text-zinc-300 dark:text-zinc-700 hover:text-zinc-500 
                     cursor-grab active:cursor-grabbing flex-shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical size={15} />
        </button>

        {/* Checkbox */}
        <button
          className="mt-0.5 flex-shrink-0 transition-all duration-150 hover:scale-110"
          onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}
        >
          {task.completed
            ? <CheckCircle2 size={18} className="text-indigo-500" />
            : <Circle size={18} className="text-zinc-300 dark:text-zinc-600 hover:text-indigo-400" />
          }
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={clsx(
              'text-sm font-medium leading-snug',
              task.completed && 'line-through text-zinc-400 dark:text-zinc-600',
              !task.completed && 'text-zinc-800 dark:text-zinc-200',
            )}>
              {task.title || <span className="italic text-zinc-400">Untitled task</span>}
            </p>

            {/* Priority dot */}
            <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
              <span className={clsx('priority-dot', priority.dot)} title={priority.label} />
            </div>
          </div>

          {/* Notes preview */}
          {task.notes && !expanded && (
            <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-0.5 truncate">
              {task.notes}
            </p>
          )}

          {/* Meta row */}
          <div className="flex items-center flex-wrap gap-2 mt-2">
            {/* Due date */}
            {dueLabel && (
              <span className={clsx(
                'inline-flex items-center gap-1 text-xs',
                overdue ? 'text-rose-500 font-medium' : 'text-zinc-400 dark:text-zinc-600',
              )}>
                <Calendar size={11} />
                {dueLabel}
              </span>
            )}

            {/* Category */}
            {category && (
              <span
                className="tag-pill text-white text-xs"
                style={{ backgroundColor: category.color + 'cc' }}
              >
                {category.icon} {category.name}
              </span>
            )}

            {/* Tags */}
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="tag-pill bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}

            {/* Subtasks progress */}
            {hasSubtasks && (
              <span className="text-xs text-zinc-400 dark:text-zinc-600 font-mono">
                {subtasksDone}/{task.subtasks.length}
              </span>
            )}
          </div>

          {/* Subtasks progress bar */}
          {hasSubtasks && (
            <div className="progress-bar mt-2">
              <div
                className="progress-fill"
                style={{ width: `${(subtasksDone / task.subtasks.length) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            className="btn-ghost"
            onClick={(e) => { e.stopPropagation(); setEditingTask(task) }}
            title="Edit"
          >
            <Edit2 size={13} />
          </button>
          <button
            className="btn-ghost hover:text-rose-500"
            onClick={(e) => { e.stopPropagation(); deleteTask(task.id) }}
            title="Delete"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
