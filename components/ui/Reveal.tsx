'use client'

import type { ReactNode } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { fadeInUp } from '@/utils/animations'

/** Revela o conteúdo quando ele entra na tela. */
export function Reveal({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
