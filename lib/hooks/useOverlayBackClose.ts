'use client'

import { useCallback, useEffect, useRef } from 'react'

/**
 * When `open` is true:
 * - Pushes a history entry so the Android hardware back button / browser back
 *   closes the overlay instead of leaving the page.
 * - Closes on Escape key.
 * - Removes the pushed history entry when closed via UI button or unmount.
 *
 * Returns a `requestClose` function to use in UI close buttons.
 */
export function useOverlayBackClose(open: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  const pushedRef = useRef(false)
  const ignoreNextPopRef = useRef(false)

  const requestClose = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false
      ignoreNextPopRef.current = true
      onCloseRef.current()
      window.history.back()
    } else {
      onCloseRef.current()
    }
  }, [])

  useEffect(() => {
    if (!open) {
      if (pushedRef.current) {
        pushedRef.current = false
        ignoreNextPopRef.current = true
        window.history.back()
      }
      return
    }

    if (!pushedRef.current) {
      try {
        window.history.pushState(
          { ...(window.history.state || {}), overlayOpen: true },
          ''
        )
        pushedRef.current = true
      } catch {
        // History API can throw in some sandboxed contexts; ignore
      }
    }

    const onPopState = () => {
      if (ignoreNextPopRef.current) {
        ignoreNextPopRef.current = false
        return
      }
      if (pushedRef.current) {
        pushedRef.current = false
        onCloseRef.current()
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        requestClose()
      }
    }

    window.addEventListener('popstate', onPopState)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('keydown', onKeyDown)
      if (pushedRef.current) {
        pushedRef.current = false
        ignoreNextPopRef.current = true
        window.history.back()
      }
    }
  }, [open, requestClose])

  return requestClose
}
