import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { site } from '@/data/site'

const socials = [
  {
    label: 'GitHub',
    href: site.links.github,
    icon: FaGithub,
    color: 'text-foreground',
  },
  {
    label: 'LinkedIn',
    href: site.links.linkedin,
    icon: FaLinkedin,
    color: 'text-[#0a8fd6]',
  },
  {
    label: 'WhatsApp',
    href: site.links.whatsapp,
    icon: FaWhatsapp,
    color: 'text-[#25d366]',
  },
].filter((social) => social.href)

export default function Footer() {
  return (
    <footer className="bg-background shadow-[0_-4px_10px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-center gap-4 px-6 py-4 sm:justify-between">
        <p className="text-xs text-amber-50 2xl:text-sm">
          Desenvolvido por {site.name} © {new Date().getFullYear()}
        </p>

        {socials.length > 0 && (
          <nav aria-label="Redes sociais" className="flex gap-4 2xl:gap-8">
            {socials.map(({ label, href, icon: Icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`rounded-full p-1 transition-opacity hover:opacity-75 ${color}`}
              >
                <Icon className="size-8" aria-hidden />
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  )
}
