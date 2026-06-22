export default function Input({ label, error, touched, ...props }) {
  const showError = error && touched
  return (
    <div className='space-y-1'>
      {label && (
        <label
          className='block text-sm font-medium text-gray-700'
          htmlFor={props.id || props.name}
        >
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2.5 rounded-xl border bg-white text-gray-900 text-sm placeholder-gray-400 outline-none transition-all
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          ${showError ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-200 hover:border-gray-300'}`}
        id={props.id || props.name}
        {...props}
      />
      {showError && (
        <p className='text-red-500 text-xs flex items-center gap-1'>
          <svg
            className='w-3 h-3 flex-shrink-0'
            viewBox='0 0 20 20'
            fill='currentColor'
          >
            <path
              fillRule='evenodd'
              d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z'
              clipRule='evenodd'
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}
