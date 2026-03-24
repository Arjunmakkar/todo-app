import { motion } from 'framer-motion'
import { CheckCircle2, Clock, TrendingUp, Zap } from 'lucide-react'
import { useStore } from '../../store'
import { format } from 'date-fns'

export default function StatsHeader() {
  const { getStats, streak, activeView } = useStore()
  const stats = getStats()

  if (activeView !== 'today') return null

  const today = format(new Date(), 'EEEE, MMMM d')

  const cards = [
    {
      icon: <Clock size={16} className="text-indigo-500" />,
      label: "Today",
      value: stats.today,
      sub: "tasks",
      color: "bg-indigo-50 dark:bg-indigo-950/40",
    },
    {
      icon: <CheckCircle2 size={16} className="text-emerald-500" />,
      label: "Done",
      value: stats.todayDone,
      sub: "completed",
      color: "bg-emerald-50 dark:bg-emerald-950/40",
    },
    {
      icon: <TrendingUp size={16} className="text-amber-500" />,
      label: "Total",
      value: stats.total,
      sub: "pending",
      color: "bg-amber-50 dark:bg-amber-950/40",
    },
    {
      icon: <Zap size={16} className="text-rose-500" />,
      label: "Streak",
      value: streak.current,
      sub: "days 🔥",
      color: "bg-rose-50 dark:bg-rose-950/40",
    },
  ]

  return (
    <div className="mb-6">
      <div className="mb-4">
        <p className="text-xs font-medium text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mb-0.5">
          {today}
        </p>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
          {stats.todayDone === stats.today && stats.today > 0
            ? "All done! 🎉"
            : stats.todayDone === 0
            ? "Let's get started"
            : `${stats.today - stats.todayDone} left to do`
          }
        </h2>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-2">
        {cards.map(({ icon, label, value, sub, color }, i) => (
          <motion.div
            key={label}
            className={`${color} rounded-xl p-3 flex flex-col gap-1`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="flex items-center gap-1.5">
              {icon}
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{label}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200 tabular-nums">
                {value}
              </span>
              <span className="text-xs text-zinc-400">{sub}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress */}
      {stats.today > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span>Daily progress</span>
            <span className="font-mono">{stats.percent}%</span>
          </div>
          <div className="progress-bar h-2">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${stats.percent}%` }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
