import { useRef } from 'react'
import LogoLoop from '@/components/LogoLoop'
import { TechLogo } from '@/components/TechLogoLoop'
import { devWebLogos } from '@/data/devWebLogos'
import { useImmersiveScroll } from '@/hooks/useImmersiveScroll'
import { useScrollScene } from '@/hooks/useScrollScene'
import { LENIS_HERO_PARALLAX_BG } from '@/lib/lenisHeroLayout'

/**
 * Escena de tecnologías: mismo espacio negro que el ecosistema, con dos filas
 * que derivan en sentidos opuestos según el scroll (no según el tiempo).
 */
export function HomeTechSection() {
  const rootRef = useRef<HTMLElement>(null)
  const immersive = useImmersiveScroll()

  useScrollScene(rootRef, { enabled: immersive })
  const split = Math.ceil(devWebLogos.length / 2)
  const rowA = devWebLogos.slice(0, split)
  const rowB = devWebLogos.slice(split)

  return (
    <section
      ref={rootRef}
      id="tecnologias"
      data-header-dark
      className="dark relative flex min-h-[78svh] w-full flex-col justify-center overflow-hidden bg-black py-24 text-white md:py-32"
      aria-labelledby="home-tech-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        data-parallax={LENIS_HERO_PARALLAX_BG}
        aria-hidden
      >
        <div className="absolute inset-x-0 top-1/4 mx-auto h-[28rem] max-w-4xl rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8">
        <h2
          id="home-tech-heading"
          data-reveal
          className="text-center text-2xl font-semibold tracking-tight text-balance text-white md:text-3xl"
        >
          Tecnologías de desarrollo web
        </h2>
        <p
          data-reveal
          className="mx-auto mt-5 max-w-xl text-center text-base text-white/75 md:text-lg"
        >
          Stack moderno para sitios rápidos, apps escalables e integraciones
          confiables — el mismo criterio que aplicamos en cada módulo de arriba.
        </p>
      </div>

      {/* Móvil: dos carruseles horizontales (sin wrap en varias filas). */}
      <div className="relative z-10 mt-10 w-full space-y-4 px-1 md:hidden [--logoloop-logoHeight:32px]">
        <LogoLoop
          logos={rowA}
          speed={70}
          direction="left"
          logoHeight={32}
          gap={28}
          fadeOut
          fadeOutColor="#000000"
          scaleOnHover
          renderItem={(item) => <TechLogo item={item} />}
          ariaLabel="Tecnologías de desarrollo web, primera fila"
        />
        <LogoLoop
          logos={rowB}
          speed={70}
          direction="right"
          logoHeight={32}
          gap={28}
          fadeOut
          fadeOutColor="#000000"
          scaleOnHover
          renderItem={(item) => <TechLogo item={item} />}
          ariaLabel="Tecnologías de desarrollo web, segunda fila"
        />
      </div>

      {/* Escritorio: dos filas en una sola línea con parallax al scroll. */}
      <div className="relative z-10 mx-auto mt-12 hidden w-full max-w-6xl space-y-6 px-5 sm:px-8 md:block md:space-y-8 md:[--logoloop-logoHeight:42px]">
        {[rowA, rowB].map((row, i) => (
          <ul
            key={i}
            className="flex flex-nowrap items-center justify-center gap-x-6 overflow-hidden md:gap-x-8"
            data-parallax-x={i === 0 ? 2 : -2}
          >
            {row.map((logo, index) => (
              <li key={index} className="min-w-16 shrink-0">
                <TechLogo item={logo} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}