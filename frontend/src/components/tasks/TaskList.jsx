import { useMemo } from 'react'
import { useTasks } from '../../context/TaskContext'
import TaskCard from './TaskCard'

const VIEW_META = {
  all:         { title: 'All Tasks',   subtitle: 'Everything on your plate' },
  today:       { title: 'Today',       subtitle: 'Tasks due today' },
  upcoming:    { title: 'Upcoming',    subtitle: 'Due in the next 7 days' },
  in_progress: { title: 'In Progress', subtitle: 'Currently being worked on' },
  done:        { title: 'Completed',   subtitle: 'Tasks you\'ve finished' },
  overdue:     { title: 'Overdue',     subtitle: 'Missed deadlines' },
  cancelled:   { title: 'Cancelled',   subtitle: 'Stopped tasks' },
}

function filterTasks(tasks, view) {
  const t0 = new Date(); t0.setHours(0, 0, 0, 0)
  const t7 = new Date(t0); t7.setDate(t7.getDate() + 7)

  switch (view) {
    case 'today':
      return tasks.filter((t) => {
        if (!t.deadline) return false
        const d = new Date(t.deadline); d.setHours(0, 0, 0, 0)
        return d.getTime() === t0.getTime()
      })
    case 'upcoming':
      return tasks.filter((t) => {
        if (!t.deadline) return false
        const d = new Date(t.deadline); d.setHours(0, 0, 0, 0)
        return d > t0 && d <= t7
      })
    case 'in_progress': return tasks.filter((t) => t.status === 'in_progress')
    case 'done':        return tasks.filter((t) => t.status === 'done')
    case 'overdue':     return tasks.filter((t) => t.status === 'overdue')
    case 'cancelled':   return tasks.filter((t) => t.status === 'cancelled')
    default:            return tasks
  }
}

function EmptyState({ view, onNewTask }) {
  const messages = {
    all:         { icon: '📋', text: 'No tasks yet', hint: 'Create your first task to get started.' },
    today:       { icon: '📅', text: 'Nothing due today', hint: 'Enjoy your clear schedule!' },
    upcoming:    { icon: '📆', text: 'Nothing upcoming', hint: 'No tasks due in the next 7 days.' },
    in_progress: { icon: '🔄', text: 'Nothing in progress', hint: 'Start working on a task to see it here.' },
    done:        { icon: '✅', text: 'No completed tasks', hint: 'Finish a task and it will appear here.' },
    overdue:     { icon: '🎉', text: 'No overdue tasks', hint: 'Great job staying on schedule!' },
    cancelled:   { icon: '🗑️', text: 'No cancelled tasks', hint: 'Cancelled tasks will appear here.' },
  }
  const { icon, text, hint } = messages[view] || messages.all

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-gray-800 font-semibold text-lg">{text}</h3>
      <p className="text-gray-400 text-sm mt-1 max-w-xs">{hint}</p>
      {view === 'all' && (
        <button
          onClick={onNewTask}
          className="mt-5 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
        >
          + New Task
        </button>
      )}
    </div>
  )
}

export default function TaskList({ view, onEdit, onNewTask }) {
  const { tasks, loading } = useTasks()
  const filtered = useMemo(() => filterTasks(tasks, view), [tasks, view])
  const meta = VIEW_META[view] || VIEW_META.all

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <svg className="w-7 h-7 animate-spin text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-8 sm:py-8 max-w-3xl mx-auto w-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{meta.title}</h1>
        <p className="text-gray-400 text-sm mt-0.5">
          {meta.subtitle}
          {filtered.length > 0 && <span className="ml-2 text-indigo-500 font-medium">· {filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>}
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState view={view} onNewTask={onNewTask} />
      ) : (
        <div className="space-y-3">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  )
}
