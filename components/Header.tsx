'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '@/data/site'
import { RotatingTitle } from './RotatingTitle'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-background shadow-md"
      onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label={`${site.name}, página inicial`}>
          <RotatingTitle />
        </Link>

        <nav aria-label="Principal" className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center transition-colors hover:text-primary md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Principal"
        hidden={!isOpen}
        className="border-t border-control px-6 py-2 md:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="block py-3 transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
