import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { format, isToday, isTomorrow, isThisWeek, parseISO } from 'date-fns'

// ─── Helpers ─────────────────────────────────────────────────────────────────
const genId = () => Math.random().toString(36).slice(2, 10)

const defaultCategories = [
  { id: 'work', name: 'Work', color: '#6366f1', icon: '💼' },
  { id: 'personal', name: 'Personal', color: '#f59e0b', icon: '🏠' },
  { id: 'health', name: 'Health', color: '#10b981', icon: '❤️' },
  { id: 'learning', name: 'Learning', color: '#3b82f6', icon: '📚' },
  { id: 'finance', name: 'Finance', color: '#f43f5e', icon: '💰' },
]

// ─── Store ────────────────────────────────────────────────────────────────────
export const useStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────────────────────────────────
      tasks: [],
      categories: defaultCategories,
      activeView: 'today',        // today | upcoming | completed | all | category/:id
      searchQuery: '',
      darkMode: false,
      sidebarOpen: true,
      editingTask: null,          // task object being edited
      addModalOpen: false,
      streak: { current: 0, lastDate: null, best: 0 },

      // ── Task CRUD ──────────────────────────────────────────────────────────
      addTask: (taskData) => set((state) => {
        const task = {
          id: genId(),
          title: '',
          notes: '',
          priority: 'medium',
          categoryId: null,
          dueDate: null,
          dueTime: null,
          completed: false,
          completedAt: null,
          subtasks: [],
          tags: [],
          order: state.tasks.length,
          createdAt: new Date().toISOString(),
          ...taskData,
        }
        return { tasks: [...state.tasks, task], addModalOpen: false }
      }),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map((t) => t.id === id ? { ...t, ...updates } : t),
        editingTask: state.editingTask?.id === id ? { ...state.editingTask, ...updates } : state.editingTask,
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
        editingTask: state.editingTask?.id === id ? null : state.editingTask,
      })),

      toggleTask: (id) => set((state) => {
        const task = state.tasks.find((t) => t.id === id)
        const completed = !task.completed
        const tasks = state.tasks.map((t) =>
          t.id === id ? { ...t, completed, completedAt: completed ? new Date().toISOString() : null } : t
        )
        // Update streak
        let streak = { ...state.streak }
        if (completed) {
          const today = format(new Date(), 'yyyy-MM-dd')
          if (streak.lastDate !== today) {
            const wasYesterday = streak.lastDate === format(new Date(Date.now() - 86400000), 'yyyy-MM-dd')
            streak.current = wasYesterday ? streak.current + 1 : 1
            streak.lastDate = today
            streak.best = Math.max(streak.current, streak.best)
          }
        }
        return { tasks, streak }
      }),

      reorderTasks: (ids) => set((state) => {
        const taskMap = Object.fromEntries(state.tasks.map((t) => [t.id, t]))
        const reordered = ids.map((id, i) => ({ ...taskMap[id], order: i }))
        const untouched = state.tasks.filter((t) => !ids.includes(t.id))
        return { tasks: [...reordered, ...untouched] }
      }),

      // ── Subtasks ───────────────────────────────────────────────────────────
      addSubtask: (taskId, title) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? { ...t, subtasks: [...t.subtasks, { id: genId(), title, completed: false }] }
            : t
        ),
      })),

      toggleSubtask: (taskId, subtaskId) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                subtasks: t.subtasks.map((s) =>
                  s.id === subtaskId ? { ...s, completed: !s.completed } : s
                ),
              }
            : t
        ),
      })),

      deleteSubtask: (taskId, subtaskId) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? { ...t, subtasks: t.subtasks.filter((s) => s.id !== subtaskId) }
            : t
        ),
      })),

      // ── Categories ─────────────────────────────────────────────────────────
      addCategory: (cat) => set((state) => ({
        categories: [...state.categories, { id: genId(), ...cat }],
      })),

      // ── UI State ───────────────────────────────────────────────────────────
      setActiveView: (view) => set({ activeView: view }),
      setSearchQuery: (q) => set({ searchQuery: q }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setEditingTask: (task) => set({ editingTask: task }),
      setAddModalOpen: (open) => set({ addModalOpen: open }),

      // ── Computed / Selectors (called as getters) ───────────────────────────
      getFilteredTasks: () => {
        const { tasks, activeView, searchQuery, categories } = get()
        let filtered = [...tasks].sort((a, b) => a.order - b.order)

        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase()
          filtered = filtered.filter(
            (t) =>
              t.title.toLowerCase().includes(q) ||
              t.notes?.toLowerCase().includes(q) ||
              t.tags?.some((tag) => tag.toLowerCase().includes(q))
          )
        }

        // View filter
        switch (true) {
          case activeView === 'today':
            filtered = filtered.filter((t) => !t.completed && t.dueDate && isToday(parseISO(t.dueDate)))
            filtered = [...filtered, ...tasks.filter((t) => !t.completed && !t.dueDate)]
            break
          case activeView === 'upcoming':
            filtered = filtered.filter((t) => !t.completed && t.dueDate && !isToday(parseISO(t.dueDate)))
            break
          case activeView === 'completed':
            filtered = filtered.filter((t) => t.completed)
            break
          case activeView.startsWith('category:'):
            const catId = activeView.split(':')[1]
            filtered = filtered.filter((t) => t.categoryId === catId && !t.completed)
            break
          default:
            filtered = filtered.filter((t) => !t.completed)
        }

        return filtered
      },

      getStats: () => {
        const { tasks } = get()
        const today = tasks.filter((t) => t.dueDate && isToday(parseISO(t.dueDate)))
        const todayDone = today.filter((t) => t.completed).length
        const total = tasks.filter((t) => !t.completed).length
        const completed = tasks.filter((t) => t.completed).length
        return { today: today.length, todayDone, total, completed, percent: today.length ? Math.round((todayDone / today.length) * 100) : 0 }
      },
    }),

    {
      name: 'daily-todo-storage',
      version: 1,
    }
  )
)
