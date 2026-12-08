'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const Confetti = dynamic(() => import('react-confetti'), { ssr: false })

export default function Celebration() {
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight })
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  if (!size) return null

  return (
    <Confetti
      className="confetti"
      width={size.width}
      height={size.height}
      numberOfPieces={220}
      recycle={false}
      gravity={0.16}
      aria-hidden="true"
    />
  )
}
