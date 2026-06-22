import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useTasks } from '../../context/TaskContext'

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  return `${days} days ago`
}

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Delete permanently?</h3>
            <p className="text-sm text-gray-500 mt-0.5">{message}</p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={onCancel} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm font-semibold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors">Delete forever</button>
        </div>
      </div>
    </div>
  )
}

export default function Bin() {
  const { binTasks, fetchBin, restoreTask, permDelete } = useTasks()
  const [confirmId, setConfirmId] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetchBin() }, [fetchBin])

  async function handleRestore(id) {
    try {
      await restoreTask(id)
      toast.success('Task restored')
    } catch {
      toast.error('Failed to restore task')
    }
  }

  async function handlePermDelete(id) {
    setLoading(true)
    try {
      await permDelete(id)
      toast.success('Permanently deleted')
    } catch {
      toast.error('Failed to delete task')
    } finally {
      setLoading(false)
      setConfirmId(null)
    }
  }

  const confirmTask = binTasks.find((t) => t.id === confirmId)

  return (
    <div className="px-4 py-6 sm:px-8 sm:py-8 max-w-3xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Bin</h1>
        <p className="text-gray-400 text-sm mt-0.5">
          Deleted tasks · restore or remove them permanently
          {binTasks.length > 0 && <span className="ml-2 text-red-400 font-medium">· {binTasks.length} item{binTasks.length !== 1 ? 's' : ''}</span>}
        </p>
      </div>

      {binTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-5xl mb-4">🗑️</div>
          <h3 className="text-gray-800 font-semibold text-lg">Bin is empty</h3>
          <p className="text-gray-400 text-sm mt-1">Deleted tasks will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {binTasks.map((task) => (
            <div key={task.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row sm:items-start gap-3 opacity-75 hover:opacity-100 transition-opacity">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-700 line-through truncate">{task.title}</h3>
                {task.description && (
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{task.description}</p>
                )}
                <p className="text-xs text-gray-400 mt-1.5">
                  Deleted {timeAgo(task.deleted_at)}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:shrink-0">
                <button
                  onClick={() => handleRestore(task.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Restore
                </button>
                <button
                  onClick={() => setConfirmId(task.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete forever
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmId && (
        <ConfirmDialog
          message={`"${confirmTask?.title}" will be gone forever.`}
          onConfirm={() => handlePermDelete(confirmId)}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}
