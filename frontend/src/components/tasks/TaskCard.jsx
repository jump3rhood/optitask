import toast from 'react-hot-toast'
import { useTasks } from '../../context/TaskContext'

const PRIORITY_STYLE = {
  low:      'bg-gray-100 text-gray-600',
  medium:   'bg-blue-100 text-blue-700',
  high:     'bg-amber-100 text-amber-700',
  critical: 'bg-red-100 text-red-700',
}

const STATUS_STYLE = {
  todo:        'bg-gray-100 text-gray-500',
  in_progress: 'bg-blue-100 text-blue-700',
  done:        'bg-green-100 text-green-700',
  overdue:     'bg-red-100 text-red-700',
  cancelled:   'bg-gray-200 text-gray-500',
}

const STATUS_LABEL = {
  todo:        'To Do',
  in_progress: 'In Progress',
  done:        'Done',
  overdue:     'Overdue',
  cancelled:   'Cancelled',
}

function formatDeadline(iso) {
  if (!iso) return null
  const d = new Date(iso)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  d.setHours(0, 0, 0, 0)
  const diff = Math.round((d - now) / 86400000)
  const label = diff === 0
    ? 'Today'
    : diff === 1
    ? 'Tomorrow'
    : diff === -1
    ? 'Yesterday'
    : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return { label, overdue: diff < 0 }
}

export default function TaskCard({ task, onEdit }) {
  const { updateTask, deleteTask } = useTasks()
  const deadline = formatDeadline(task.deadline)
  const isDone = task.status === 'done'

  async function toggleDone() {
    try {
      await updateTask(task.id, { status: isDone ? 'todo' : 'done' })
    } catch {
      toast.error('Failed to update task')
    }
  }

  async function handleDelete() {
    try {
      await deleteTask(task.id)
      toast.success('Moved to bin')
    } catch {
      toast.error('Failed to delete task')
    }
  }

  return (
    <div className={`group bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3 hover:shadow-md transition-shadow ${isDone ? 'opacity-60' : ''}`}>
      {/* Checkbox */}
      <button
        onClick={toggleDone}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all
          ${isDone ? 'border-green-500 bg-green-500' : 'border-gray-300 hover:border-indigo-400'}`}
      >
        {isDone && (
          <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className={`text-sm font-semibold text-gray-900 leading-snug ${isDone ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </h3>
          {/* Actions – visible on hover */}
          <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Move to bin"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {task.description && (
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{task.description}</p>
        )}

        {/* Badges row */}
        <div className="flex items-center flex-wrap gap-1.5 mt-2">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${PRIORITY_STYLE[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLE[task.status]}`}>
            {STATUS_LABEL[task.status]}
          </span>
          {deadline && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
              ${deadline.overdue ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-500'}`}>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {deadline.label}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
