import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthLayout from './AuthLayout'
import Input from './Input'
import { useForm } from '../hooks/useForm'
import { useAuth } from '../context/AuthContext'
import { register as apiRegister } from '../api/auth'

function validate(values) {
  const errs = {}
  if (!values.name.trim()) errs.name = 'Name is required'
  else if (values.name.trim().length < 2) errs.name = 'Name must be at least 2 characters'

  if (!values.email) errs.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Enter a valid email'

  if (!values.password) errs.password = 'Password is required'
  else if (values.password.length < 6) errs.password = 'Password must be at least 6 characters'

  if (!values.confirmPassword) errs.confirmPassword = 'Please confirm your password'
  else if (values.confirmPassword !== values.password) errs.confirmPassword = 'Passwords do not match'

  return errs
}

export default function Signup() {
  const { saveSession } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const { values, errors, touched, onChange, onBlur, setAllErrors } = useForm({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  function touchAll() {
    ;['name', 'email', 'password', 'confirmPassword'].forEach((k) =>
      onBlur({ target: { name: k } })
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const errs = validate(values)
    if (Object.keys(errs).length) {
      setAllErrors(errs)
      touchAll()
      return
    }

    setLoading(true)
    try {
      const { token, user } = await apiRegister({
        name: values.name.trim(),
        email: values.email,
        password: values.password,
      })
      saveSession(token, user)
      toast.success(`Account created! Welcome, ${user.name.split(' ')[0]}!`)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const serverErrors = err?.errors
      if (serverErrors?.length) {
        const mapped = {}
        serverErrors.forEach(({ path, msg }) => {
          if (path) mapped[path] = msg
        })
        setAllErrors(mapped)
        touchAll()
        toast.error('Please fix the highlighted fields.')
      } else {
        const msg = err?.message || 'Registration failed. Please try again.'
        toast.error(msg)
        if (msg.toLowerCase().includes('email')) {
          setAllErrors({ email: 'This email is already registered' })
          onBlur({ target: { name: 'email' } })
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = (() => {
    const p = values.password
    if (!p) return null
    if (p.length < 6) return { label: 'Too short', color: 'bg-red-400', width: 'w-1/4' }
    if (p.length < 8) return { label: 'Weak', color: 'bg-orange-400', width: 'w-2/4' }
    if (!/[A-Z]/.test(p) || !/[0-9]/.test(p)) return { label: 'Fair', color: 'bg-yellow-400', width: 'w-3/4' }
    return { label: 'Strong', color: 'bg-green-500', width: 'w-full' }
  })()

  return (
    <AuthLayout>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500 text-sm mt-1">Get started with Optitask for free</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Full name"
            type="text"
            name="name"
            placeholder="Jane Smith"
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            error={errors.name}
            touched={touched.name}
            autoComplete="name"
          />

          <Input
            label="Email address"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            error={errors.email}
            touched={touched.email}
            autoComplete="email"
          />

          {/* Password with strength meter */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min. 6 characters"
                value={values.password}
                onChange={onChange}
                onBlur={onBlur}
                autoComplete="new-password"
                className={`w-full px-4 py-2.5 pr-10 rounded-xl border bg-white text-gray-900 text-sm placeholder-gray-400 outline-none transition-all
                  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                  ${errors.password && touched.password ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-200 hover:border-gray-300'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Strength bar */}
            {passwordStrength && (
              <div className="space-y-1 pt-1">
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color} ${passwordStrength.width}`} />
                </div>
                <p className={`text-xs font-medium ${
                  passwordStrength.label === 'Strong' ? 'text-green-600' :
                  passwordStrength.label === 'Fair'   ? 'text-yellow-600' :
                  passwordStrength.label === 'Weak'   ? 'text-orange-600' : 'text-red-500'
                }`}>{passwordStrength.label}</p>
              </div>
            )}

            {errors.password && touched.password && (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <svg className="w-3 h-3 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.password}
              </p>
            )}
          </div>

          <Input
            label="Confirm password"
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={values.confirmPassword}
            onChange={onChange}
            onBlur={onBlur}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 text-sm shadow-sm"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Creating account…
              </>
            ) : (
              'Create account'
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-medium hover:text-indigo-700 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
