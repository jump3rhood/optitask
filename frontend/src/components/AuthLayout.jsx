export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-indigo-300 rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <span className="text-white text-2xl font-bold tracking-tight">Optitask</span>
        </div>

        {/* Center content */}
        <div className="relative space-y-6">
          <h2 className="text-white text-4xl font-bold leading-tight">
            Manage tasks.<br />
            Move faster.<br />
            <span className="text-indigo-200">Stay in sync.</span>
          </h2>
          <p className="text-indigo-200 text-lg leading-relaxed max-w-sm">
            One place for your team's tasks, deadlines, and priorities — so nothing slips through the cracks.
          </p>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            {[['125K+', 'Tasks completed'], ['12K+', 'Teams onboarded'], ['99.9%', 'Uptime']].map(([val, label]) => (
              <div key={label}>
                <div className="text-white text-xl font-bold">{val}</div>
                <div className="text-indigo-300 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative bg-indigo-700/50 rounded-2xl p-5">
          <p className="text-indigo-100 text-sm leading-relaxed italic">
            "Optitask helped our team cut missed deadlines by 60% in the first month."
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-400 flex items-center justify-center text-white text-xs font-bold">A</div>
            <div>
              <div className="text-white text-sm font-medium">Aditya A.</div>
              <div className="text-indigo-300 text-xs">Engineering Lead, Cloudora</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 bg-gray-50">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <span className="text-gray-900 text-xl font-bold">Optitask</span>
        </div>

        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
