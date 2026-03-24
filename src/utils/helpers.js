import { format, isToday, isTomorrow, isThisWeek, isPast, parseISO } from 'date-fns'

export const PRIORITY_CONFIG = {
  high:   { label: 'High',   color: 'text-rose-500',   bg: 'bg-rose-50 dark:bg-rose-950/40',   dot: 'bg-rose-500',   ring: 'ring-rose-500/20' },
  medium: { label: 'Medium', color: 'text-amber-500',  bg: 'bg-amber-50 dark:bg-amber-950/40', dot: 'bg-amber-500',  ring: 'ring-amber-500/20' },
  low:    { label: 'Low',    color: 'text-sky-500',    bg: 'bg-sky-50 dark:bg-sky-950/40',     dot: 'bg-sky-500',    ring: 'ring-sky-500/20' },
}

export const formatDueDate = (dateStr, timeStr) => {
  if (!dateStr) return null
  const date = parseISO(dateStr)
  let label
  if (isToday(date)) label = 'Today'
  else if (isTomorrow(date)) label = 'Tomorrow'
  else if (isThisWeek(date)) label = format(date, 'EEEE')
  else label = format(date, 'MMM d')
  if (timeStr) label += ` at ${timeStr}`
  return label
}

export const isDueSoon = (dateStr) => {
  if (!dateStr) return false
  const date = parseISO(dateStr)
  return isToday(date) || isPast(date)
}

export const isOverdue = (dateStr, completed) => {
  if (!dateStr || completed) return false
  return isPast(parseISO(dateStr)) && !isToday(parseISO(dateStr))
}

export const clsx = (...classes) => classes.filter(Boolean).join(' ')

export const KEYBOARD_SHORTCUTS = [
  { key: 'n', meta: false, description: 'New task', action: 'new-task' },
  { key: 'k', meta: true,  description: 'Search',   action: 'search' },
  { key: '1', meta: false, description: "Today's tasks", action: 'view-today' },
  { key: '2', meta: false, description: 'Upcoming', action: 'view-upcoming' },
  { key: '3', meta: false, description: 'Completed', action: 'view-completed' },
  { key: 'd', meta: false, description: 'Toggle dark mode', action: 'dark-mode' },
  { key: 'Escape', meta: false, description: 'Close modal', action: 'escape' },
]
