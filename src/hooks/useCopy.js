import { useState, useCallback } from 'react'

export function useCopy(timeout = 1800) {
  const [copiedId, setCopiedId] = useState(null)

  const copy = useCallback((text, id = 'default') => {
    if (!text) return
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), timeout)
    })
  }, [timeout])

  const isCopied = (id = 'default') => copiedId === id

  return { copy, isCopied }
}
