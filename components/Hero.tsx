import Image from 'next/image'
import { site } from '@/data/site'

export default function Hero() {
  return (
    <section className="flex min-h-svh animate-fade-in flex-col items-center justify-center gap-8 px-4 pt-16 text-center md:flex-row md:text-left">
      <div>
        <h1 className="text-2xl 2xl:text-[54px] 2xl:leading-tight">
          Olá, sou {site.name}
        </h1>
        <p className="mt-4 text-3xl text-primary md:text-4xl">{site.role}</p>
      </div>

      <Image
        src={site.photo}
        alt={`Foto de ${site.fullName}`}
        width={220}
        height={220}
        preload
        className="size-[220px] rounded-full object-cover object-[50%_20%] shadow-lg"
      />
    </section>
  )
}
