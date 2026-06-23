'use client'

import { useEffect } from 'react'

export default function AOSInit() {
  useEffect(() => {
    // Dynamically import AOS on client only
    import('aos').then((AOS) => {
      AOS.default.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        mirror: false,
        anchorPlacement: 'top-bottom',
        offset: 100,
        disable: () => window.innerWidth < 320,
      })
    })
  }, [])

  return null
}
