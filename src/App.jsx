import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useStore } from './store'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import TaskList from './components/tasks/TaskList'
import StatsHeader from './components/tasks/StatsHeader'
import FilterBar from './components/tasks/FilterBar'
import TaskModal from './components/modals/TaskModal'
import AddTaskModal from './components/modals/AddTaskModal'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

export default function App() {
  const { darkMode, editingTask, addModalOpen } = useStore()

  // Apply dark mode class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Register keyboard shortcuts
  useKeyboardShortcuts()

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 py-6">
            <StatsHeader />
            <FilterBar />
            <TaskList />
          </div>
        </main>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {addModalOpen && <AddTaskModal key="add-modal" />}
        {editingTask && <TaskModal key="edit-modal" />}
      </AnimatePresence>
    </div>
  )
}
