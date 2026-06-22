import { useState } from 'react'

export function useForm(initial) {
  const [values, setValues]   = useState(initial)
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})

  function onChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  function onBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
  }

  function setFieldError(name, msg) {
    setErrors((e) => ({ ...e, [name]: msg }))
  }

  function setAllErrors(errs) {
    setErrors(errs)
  }

  function reset() {
    setValues(initial)
    setErrors({})
    setTouched({})
  }

  return { values, errors, touched, onChange, onBlur, setFieldError, setAllErrors, reset }
}
