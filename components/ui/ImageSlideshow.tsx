'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useInView, useReducedMotion } from 'framer-motion'

const INTERVAL = 3500

type ImageSlideshowProps = {
  images: string[]
  label: string
  sizes: string
}

/** Alterna as imagens deslizando. Pausa fora da tela e com o mouse em cima. */
export function ImageSlideshow({ images, label, sizes }: ImageSlideshowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Com duas imagens, repetir a lista garante que a próxima sempre venha da direita.
  const slides = images.length === 2 ? [...images, ...images] : images
  const isPlaying =
    slides.length > 1 && inView && !isPaused && !reducedMotion

  useEffect(() => {
    if (!isPlaying) return

    const id = setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      INTERVAL,
    )
    return () => clearInterval(id)
  }, [isPlaying, slides.length])

  const previous = (index - 1 + slides.length) % slides.length

  const position = (slide: number) => {
    if (slide === index) return 'translate-x-0 transition-transform'
    if (slide === previous) return '-translate-x-full transition-transform'
    // As demais esperam à direita, sem transição, para não cruzarem a tela.
    return 'translate-x-full'
  }

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((src, slide) => (
        <Image
          key={slide}
          src={src}
          alt=""
          fill
          sizes={sizes}
          // Ao entrar na tela, carrega todas para a troca não piscar.
          loading={inView ? 'eager' : 'lazy'}
          className={`object-cover duration-700 ease-in-out ${position(slide)}`}
        />
      ))}
    </div>
  )
}
