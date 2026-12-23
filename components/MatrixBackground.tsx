'use client'

import { useEffect, useRef } from 'react'

const CELL_SIZE = 24
const FRAME_INTERVAL = 60

/** Chuva de 0 e 1 desenhada em canvas, fixa atrás do conteúdo. */
export function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let drops: number[] = []
    let frameId = 0
    let lastFrame = 0

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = '#60a5fa'
      ctx.font = `bold ${CELL_SIZE - 2}px monospace`

      drops.forEach((row, column) => {
        const digit = Math.random() < 0.5 ? '0' : '1'
        ctx.fillText(digit, column * CELL_SIZE, row * CELL_SIZE)

        const leftScreen = row * CELL_SIZE > canvas.height
        drops[column] = leftScreen && Math.random() > 0.95 ? 0 : row + 1
      })
    }

    // requestAnimationFrame já pausa sozinho quando a aba fica oculta.
    const loop = (time: number) => {
      if (time - lastFrame >= FRAME_INTERVAL) {
        lastFrame = time
        draw()
      }
      frameId = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(frameId)
      if (reducedMotion.matches) {
        // Sem animação: desenha uma única composição estática.
        for (let i = 0; i < 40; i++) draw()
      } else {
        frameId = requestAnimationFrame(loop)
      }
    }

    const setup = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const rows = Math.ceil(canvas.height / CELL_SIZE)
      drops = Array.from(
        { length: Math.ceil(canvas.width / CELL_SIZE) },
        () => Math.floor(Math.random() * -rows),
      )
      start()
    }

    const handleResize = () => {
      // No celular, a barra de endereço muda só a altura ao rolar: ignorar
      // pequenas variações evita limpar o canvas a cada scroll.
      const sameWidth = canvas.width === window.innerWidth
      const heightDelta = Math.abs(canvas.height - window.innerHeight)
      if (!sameWidth || heightDelta >= 120) setup()
    }

    setup()
    window.addEventListener('resize', handleResize)
    reducedMotion.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  )
}
