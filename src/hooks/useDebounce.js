import { useEffect, useState } from 'react'

// Delays updating a value until the user stops changing it — handy for
// search inputs so we don't filter on every keystroke.
export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
