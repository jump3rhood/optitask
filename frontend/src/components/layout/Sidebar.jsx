import { useTasks } from '../../context/TaskContext'
import { useAuth } from '../../context/AuthContext'

const today = () => {
  const d = new Date(); d.setHours(0, 0, 0, 0); return d
}
const inDays = (n) => {
  const d = today(); d.setDate(d.getDate() + n); return d
}

function counts(tasks) {
  const t = today().getTime()
  const t7 = inDays(7).getTime()
  return {
    all:         tasks.length,
    today:       tasks.filter(x => { if (!x.deadline) return false; const d = new Date(x.deadline); d.setHours(0,0,0,0); return d.getTime() === t }).length,
    upcoming:    tasks.filter(x => { if (!x.deadline) return false; const d = new Date(x.deadline); d.setHours(0,0,0,0); return d.getTime() > t && d.getTime() <= t7 }).length,
    in_progress: tasks.filter(x => x.status === 'in_progress').length,
    done:        tasks.filter(x => x.status === 'done').length,
    overdue:     tasks.filter(x => x.status === 'overdue').length,
    cancelled:   tasks.filter(x => x.status === 'cancelled').length,
  }
}

const NAV = [
  {
    group: 'Menu',
    items: [
      { id: 'all',      label: 'All Tasks',   icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
      { id: 'today',    label: 'Today',        icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
      { id: 'upcoming', label: 'Upcoming',     icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    ],
  },
  {
    group: 'Status',
    items: [
      { id: 'in_progress', label: 'In Progress', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', dot: 'bg-blue-500' },
      { id: 'done',        label: 'Completed',   icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', dot: 'bg-green-500' },
      { id: 'overdue',     label: 'Overdue',     icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', dot: 'bg-red-500' },
      { id: 'cancelled',   label: 'Cancelled',   icon: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z', dot: 'bg-gray-400' },
    ],
  },
]

function Badge({ n }) {
  if (!n) return null
  return (
    <span className="ml-auto text-xs bg-indigo-100 text-indigo-600 font-semibold rounded-full px-2 py-0.5 min-w-[20px] text-center">
      {n}
    </span>
  )
}

export default function Sidebar({ view, setView, onNewTask }) {
  const { tasks, binTasks } = useTasks()
  const { user, logout } = useAuth()
  const c = counts(tasks)

  function NavItem({ item }) {
    const active = view === item.id
    return (
      <button
        onClick={() => setView(item.id)}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all
          ${active
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
      >
        {item.dot && (
          <span className={`w-2 h-2 rounded-full ${active ? 'bg-white' : item.dot} shrink-0`} />
        )}
        {!item.dot && (
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d={item.icon} />
          </svg>
        )}
        <span className="truncate">{item.label}</span>
        <Badge n={c[item.id]} />
      </button>
    )
  }

  return (
    <aside className="w-56 shrink-0 flex flex-col bg-white border-r border-gray-200 h-screen">
      {/* Logo */}
      <div className="px-4 py-5 flex items-center gap-2.5 border-b border-gray-100">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        <span className="font-bold text-gray-900 text-base">Optitask</span>
      </div>

      {/* New Task button */}
      <div className="px-3 pt-4 pb-2">
        <button
          onClick={onNewTask}
          className="w-full flex items-center justify-center gap-2 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        {NAV.map(({ group, items }) => (
          <div key={group}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-1">{group}</p>
            <div className="space-y-0.5">
              {items.map((item) => <NavItem key={item.id} item={item} />)}
            </div>
          </div>
        ))}

        {/* Bin */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-1">Other</p>
          <button
            onClick={() => setView('bin')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all
              ${view === 'bin'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="truncate">Bin</span>
            {binTasks.length > 0 && <Badge n={binTasks.length} />}
          </button>
        </div>
      </nav>

      {/* User */}
      <div className="px-3 pb-4 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-gray-50 group">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            title="Sign out"
            className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}
