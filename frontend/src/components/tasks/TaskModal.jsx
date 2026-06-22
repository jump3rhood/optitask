import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useTasks } from '../../context/TaskContext'
import { useForm } from '../../hooks/useForm'

const PRIORITIES = [
  { value: 'low',      label: 'Low',      color: 'bg-gray-100 text-gray-600 border-gray-200 data-[active=true]:bg-gray-600 data-[active=true]:text-white data-[active=true]:border-gray-600' },
  { value: 'medium',   label: 'Medium',   color: 'bg-blue-50 text-blue-600 border-blue-200 data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:border-blue-600' },
  { value: 'high',     label: 'High',     color: 'bg-amber-50 text-amber-600 border-amber-200 data-[active=true]:bg-amber-500 data-[active=true]:text-white data-[active=true]:border-amber-500' },
  { value: 'critical', label: 'Critical', color: 'bg-red-50 text-red-600 border-red-200 data-[active=true]:bg-red-600 data-[active=true]:text-white data-[active=true]:border-red-600' },
]

const STATUSES = [
  { value: 'todo',        label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done',        label: 'Done' },
  { value: 'overdue',     label: 'Overdue' },
  { value: 'cancelled',   label: 'Cancelled' },
]

const TODAY = new Date().toISOString().slice(0, 10)

function toDateInput(iso) {
  if (!iso) return ''
  return iso.slice(0, 10)
}

export default function TaskModal({ task, onClose }) {
  const { createTask, updateTask } = useTasks()
  const [loading, setLoading] = useState(false)
  const isEdit = !!task

  const { values, errors, touched, onChange, onBlur, setAllErrors } = useForm({
    title:       task?.title       ?? '',
    description: task?.description ?? '',
    priority:    task?.priority    ?? 'medium',
    status:      task?.status      ?? 'todo',
    deadline:    toDateInput(task?.deadline),
  })

  // Close on Escape
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function validate() {
    const errs = {}
    if (!values.title.trim()) errs.title = 'Title is required'
    if (values.deadline && values.deadline < TODAY) errs.deadline = 'Deadline cannot be in the past'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setAllErrors(errs)
      Object.keys(errs).forEach((k) => onBlur({ target: { name: k } }))
      return
    }

    const body = {
      title:       values.title.trim(),
      description: values.description.trim() || null,
      priority:    values.priority,
      status:      values.status,
      deadline:    values.deadline || null,
    }

    setLoading(true)
    try {
      if (isEdit) {
        await updateTask(task.id, body)
        toast.success('Task updated')
      } else {
        await createTask(body)
        toast.success('Task created')
      }
      onClose()
    } catch (err) {
      const msg = err?.errors?.[0]?.msg || err?.message || 'Something went wrong'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  function setPriority(val) {
    onChange({ target: { name: 'priority', value: val } })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            {isEdit ? 'Edit Task' : 'New Task'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Title */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              name="title"
              value={values.title}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="What needs to be done?"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-all
                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                ${errors.title && touched.title ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'}`}
            />
            {errors.title && touched.title && (
              <p className="text-red-500 text-xs">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={values.description}
              onChange={onChange}
              rows={3}
              placeholder="Add details (optional)"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
            />
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Priority</label>
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  data-active={values.priority === p.value}
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold transition-all ${p.color}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status + Deadline row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select
                name="status"
                value={values.status}
                onChange={onChange}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Deadline</label>
              <input
                type="date"
                name="deadline"
                value={values.deadline}
                onChange={onChange}
                onBlur={onBlur}
                min={TODAY}
                className={`w-full px-3 py-2.5 rounded-xl border text-sm text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                  ${errors.deadline && touched.deadline ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'}`}
              />
              {errors.deadline && touched.deadline && (
                <p className="text-red-500 text-xs">{errors.deadline}</p>
              )}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            {loading && (
              <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            )}
            {isEdit ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </div>
    </div>
  )
}
