'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined
    function sync() {
      scroll?.destroy()
      scroll = reduced.matches ? undefined : new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.13,
        prevent: element => element.matches('textarea, select, [data-native-scroll]'),
      })
    }
    sync()
    reduced.addEventListener('change', sync)
    return () => {
      reduced.removeEventListener('change', sync)
      scroll?.destroy()
    }
  }, [])
  return null
}
