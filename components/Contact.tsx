import { FaEnvelope, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { site } from '@/data/site'
import { ButtonLink } from './ui/ButtonLink'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

export default function Contact() {
  return (
    <section id="contato" className="px-4 text-center">
      <SectionTitle>Entre em contato</SectionTitle>

      <Reveal>
        <p className="mx-auto mt-8 max-w-2xl leading-relaxed text-muted">
          Estou disponível para oportunidades, projetos e colaborações em
          Desenvolvimento Fullstack.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <ButtonLink
            href={site.links.email}
            icon={<FaEnvelope aria-hidden />}
          >
            Enviar e-mail
          </ButtonLink>
          <ButtonLink
            href={site.links.linkedin}
            icon={<FaLinkedin aria-hidden />}
          >
            LinkedIn
          </ButtonLink>
          <ButtonLink
            href={site.links.whatsapp}
            icon={<FaWhatsapp aria-hidden />}
          >
            WhatsApp
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
