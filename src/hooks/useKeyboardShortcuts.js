import { useEffect } from 'react'
import { useStore } from '../store'

export const useKeyboardShortcuts = () => {
  const { setAddModalOpen, setSearchQuery, setActiveView, toggleDarkMode, editingTask, setEditingTask, addModalOpen } = useStore()

  useEffect(() => {
    const handler = (e) => {
      // Ignore if typing in input/textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        if (e.key === 'Escape') {
          e.target.blur()
          if (addModalOpen) setAddModalOpen(false)
          if (editingTask) setEditingTask(null)
        }
        return
      }

      const isMeta = e.metaKey || e.ctrlKey

      switch (e.key) {
        case 'n':
          if (!isMeta) { e.preventDefault(); setAddModalOpen(true) }
          break
        case 'k':
          if (isMeta) { e.preventDefault(); document.getElementById('search-input')?.focus() }
          break
        case '1':
          setActiveView('today'); break
        case '2':
          setActiveView('upcoming'); break
        case '3':
          setActiveView('completed'); break
        case 'd':
          if (!isMeta) toggleDarkMode(); break
        case 'Escape':
          setAddModalOpen(false)
          setEditingTask(null)
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [addModalOpen, editingTask])
}
