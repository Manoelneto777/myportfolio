'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { site } from '@/data/site'

const INTERVAL = 3000

export function RotatingTitle() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(
      () => setIndex((current) => (current + 1) % site.rotatingTitles.length),
      INTERVAL,
    )
    return () => clearInterval(id)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <span aria-hidden className="flex h-8 items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="whitespace-nowrap text-lg tracking-tight text-primary 2xl:text-2xl"
          >
            {site.rotatingTitles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </MotionConfig>
  )
}
