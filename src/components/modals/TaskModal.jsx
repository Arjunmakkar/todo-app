import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  X, Trash2, Calendar, Clock, Flag, Tag,
  Plus, CheckSquare, Square, Circle, CheckCircle2,
  ChevronDown,
} from 'lucide-react'
import { useStore } from '../../store'
import { PRIORITY_CONFIG, clsx } from '../../utils/helpers'
import { format } from 'date-fns'

const PRIORITY_OPTIONS = ['high', 'medium', 'low']

export default function TaskModal() {
  const {
    editingTask: task, setEditingTask,
    updateTask, deleteTask,
    categories, addSubtask, toggleSubtask, deleteSubtask,
  } = useStore()

  const [newSubtask, setNewSubtask] = useState('')
  const [newTag, setNewTag] = useState('')
  const titleRef = useRef(null)

  useEffect(() => {
    if (task) {
      setTimeout(() => titleRef.current?.focus(), 50)
    }
  }, [task?.id])

  if (!task) return null

  const handleClose = () => setEditingTask(null)
  const handleDelete = () => { deleteTask(task.id); handleClose() }

  const update = (key, val) => updateTask(task.id, { [key]: val })

  const handleAddSubtask = (e) => {
    e.preventDefault()
    if (newSubtask.trim()) {
      addSubtask(task.id, newSubtask.trim())
      setNewSubtask('')
    }
  }

  const handleAddTag = (e) => {
    e.preventDefault()
    const tag = newTag.trim().replace(/^#/, '').toLowerCase()
    if (tag && !task.tags?.includes(tag)) {
      update('tags', [...(task.tags || []), tag])
      setNewTag('')
    }
  }

  const removeTag = (tag) => update('tags', task.tags.filter((t) => t !== tag))

  const subtaskProgress = task.subtasks.length
    ? Math.round((task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100)
    : 0

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <motion.div
        className="modal-content w-full"
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <button
              className="transition-all hover:scale-110"
              onClick={() => updateTask(task.id, { completed: !task.completed, completedAt: !task.completed ? new Date().toISOString() : null })}
            >
              {task.completed
                ? <CheckCircle2 size={20} className="text-indigo-500" />
                : <Circle size={20} className="text-zinc-300 dark:text-zinc-600" />
              }
            </button>
            <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">
              {task.completed ? 'Completed' : 'Active'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button className="btn-ghost hover:text-rose-500" onClick={handleDelete} title="Delete task">
              <Trash2 size={15} />
            </button>
            <button className="btn-ghost" onClick={handleClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="px-5 pb-5 space-y-4">
          {/* Title */}
          <textarea
            ref={titleRef}
            className="w-full bg-transparent text-lg font-semibold text-zinc-900 dark:text-zinc-100
                       placeholder-zinc-300 dark:placeholder-zinc-700 resize-none
                       focus:outline-none leading-snug"
            placeholder="Task title…"
            rows={2}
            value={task.title}
            onChange={(e) => update('title', e.target.value)}
          />

          {/* Notes */}
          <textarea
            className="input-field resize-none text-sm"
            placeholder="Add notes…"
            rows={3}
            value={task.notes || ''}
            onChange={(e) => update('notes', e.target.value)}
          />

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Due date */}
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1 flex items-center gap-1">
                <Calendar size={11} /> Due date
              </label>
              <input
                type="date"
                className="input-field text-sm"
                value={task.dueDate || ''}
                onChange={(e) => update('dueDate', e.target.value || null)}
              />
            </div>

            {/* Due time */}
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1 flex items-center gap-1">
                <Clock size={11} /> Time
              </label>
              <input
                type="time"
                className="input-field text-sm"
                value={task.dueTime || ''}
                onChange={(e) => update('dueTime', e.target.value || null)}
              />
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-2 flex items-center gap-1">
              <Flag size={11} /> Priority
            </label>
            <div className="flex gap-2">
              {PRIORITY_OPTIONS.map((p) => {
                const cfg = PRIORITY_CONFIG[p]
                return (
                  <button
                    key={p}
                    className={clsx(
                      'flex-1 py-1.5 rounded-lg text-xs font-medium border-2 transition-all',
                      task.priority === p
                        ? `${cfg.bg} ${cfg.color} border-current`
                        : 'border-transparent bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700',
                    )}
                    onClick={() => update('priority', p)}
                  >
                    {cfg.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-2 flex items-center gap-1">
              <Tag size={11} /> Category
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                className={clsx(
                  'tag-pill border transition-all',
                  !task.categoryId
                    ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border-transparent hover:border-zinc-300',
                )}
                onClick={() => update('categoryId', null)}
              >
                None
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={clsx(
                    'tag-pill border transition-all',
                    task.categoryId === cat.id
                      ? 'text-white border-transparent'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border-transparent hover:border-zinc-300',
                  )}
                  style={task.categoryId === cat.id ? { backgroundColor: cat.color } : {}}
                  onClick={() => update('categoryId', cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-2"># Tags</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {task.tags?.map((tag) => (
                <span key={tag} className="tag-pill bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  #{tag}
                  <button onClick={() => removeTag(tag)} className="ml-1 hover:text-rose-500">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
            <form onSubmit={handleAddTag} className="flex gap-2">
              <input
                className="input-field text-sm flex-1"
                placeholder="Add tag…"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
              />
              <button type="submit" className="btn-primary px-3 py-1.5">Add</button>
            </form>
          </div>

          {/* Subtasks */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-zinc-500 flex items-center gap-1">
                <CheckSquare size={11} /> Subtasks
              </label>
              {task.subtasks.length > 0 && (
                <span className="text-xs font-mono text-zinc-400">
                  {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
                </span>
              )}
            </div>

            {task.subtasks.length > 0 && (
              <div className="progress-bar mb-3">
                <div className="progress-fill" style={{ width: `${subtaskProgress}%` }} />
              </div>
            )}

            <div className="space-y-1.5 mb-2">
              {task.subtasks.map((sub) => (
                <div key={sub.id} className="flex items-center gap-2 group">
                  <button onClick={() => toggleSubtask(task.id, sub.id)}>
                    {sub.completed
                      ? <CheckCircle2 size={15} className="text-indigo-500" />
                      : <Circle size={15} className="text-zinc-300 dark:text-zinc-600" />
                    }
                  </button>
                  <span className={clsx(
                    'flex-1 text-sm',
                    sub.completed && 'line-through text-zinc-400',
                  )}>
                    {sub.title}
                  </span>
                  <button
                    className="opacity-0 group-hover:opacity-100 btn-ghost hover:text-rose-500 p-0.5"
                    onClick={() => deleteSubtask(task.id, sub.id)}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddSubtask} className="flex gap-2">
              <input
                className="input-field text-sm flex-1"
                placeholder="Add subtask…"
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
              />
              <button type="submit" className="btn-primary px-3 py-1.5">
                <Plus size={14} />
              </button>
            </form>
          </div>

          {/* Created at */}
          {task.createdAt && (
            <p className="text-xs text-zinc-300 dark:text-zinc-700 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              Created {format(new Date(task.createdAt), 'MMM d, yyyy · h:mm a')}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
