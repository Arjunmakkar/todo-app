import { useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  DndContext, closestCenter, PointerSensor,
  useSensor, useSensors, DragOverlay,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { ClipboardList, Sun, Star } from 'lucide-react'
import { useStore } from '../../store'
import TaskCard from './TaskCard'

// ─── Empty States ─────────────────────────────────────────────────────────────
function EmptyState({ view }) {
  const messages = {
    today: {
      icon: <Sun size={32} className="text-amber-400" />,
      title: "You're all clear for today",
      sub: "Add tasks with due date 'Today' or press N to create one.",
    },
    upcoming: {
      icon: <Star size={32} className="text-indigo-400" />,
      title: "Nothing scheduled ahead",
      sub: "Plan your future tasks with due dates to see them here.",
    },
    completed: {
      icon: <span className="text-4xl">🎉</span>,
      title: "No completed tasks yet",
      sub: "Check off tasks to see them here.",
    },
    default: {
      icon: <ClipboardList size={32} className="text-zinc-300 dark:text-zinc-700" />,
      title: "No tasks found",
      sub: "Press N to create your first task.",
    },
  }

  const msg = messages[view] || messages.default

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-3">{msg.icon}</div>
      <h3 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 mb-1">{msg.title}</h3>
      <p className="text-xs text-zinc-400 dark:text-zinc-600 max-w-xs">{msg.sub}</p>
    </motion.div>
  )
}

// ─── Task List ────────────────────────────────────────────────────────────────
export default function TaskList() {
  const { getFilteredTasks, reorderTasks, activeView, searchQuery } = useStore()
  const tasks = getFilteredTasks()

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const handleDragEnd = useCallback(({ active, over }) => {
    if (!over || active.id === over.id) return
    const oldIndex = tasks.findIndex((t) => t.id === active.id)
    const newIndex = tasks.findIndex((t) => t.id === over.id)
    const reordered = arrayMove(tasks, oldIndex, newIndex)
    reorderTasks(reordered.map((t) => t.id))
  }, [tasks, reorderTasks])

  if (tasks.length === 0) {
    return searchQuery
      ? <motion.div className="text-center py-16 text-sm text-zinc-400">
          No tasks match "<strong>{searchQuery}</strong>"
        </motion.div>
      : <EmptyState view={activeView} />
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </div>
      </SortableContext>
    </DndContext>
  )
}
