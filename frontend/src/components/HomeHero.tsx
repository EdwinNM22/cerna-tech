import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { LenisHeroParallax } from '@/components/LenisHeroParallax'
import Particles from '@/components/Particles'
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text'
import { usePrefersReducedEffects } from '@/hooks/usePrefersReducedEffects'
import {
  LENIS_HERO_GRADIENT_LIGHT,
  LENIS_HERO_PARALLAX_BG,
  LENIS_HERO_PARALLAX_FG,
} from '@/lib/lenisHeroLayout'
import { cn } from '@/lib/utils'

const heroImage = (width: number) =>
  `https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=${width}&q=75`

const brandGradient = { colorFrom: '#0ea5e9', colorTo: '#6366f1' } as const

export function HomeHero() {
  const reduceMotion = useReducedMotion()
  const reduceEffects = usePrefersReducedEffects()
  const heroRef = useRef<HTMLElement>(null)
  const inView = useInView(heroRef)
  const showParticles = !reduceEffects && !reduceMotion && inView

  return (
    <section ref={heroRef} data-header-dark className="relative w-full overflow-hidden bg-slate-950 md:min-h-svh">
      <LenisHeroParallax
        className="absolute inset-0"
        strength={LENIS_HERO_PARALLAX_BG}
      >
        <img
          src={heroImage(1600)}
          srcSet={[640, 960, 1600, 2240].map((width) => `${heroImage(width)} ${width}w`).join(', ')}
          sizes="100vw"
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </LenisHeroParallax>

      <div
        className={`absolute inset-0 ${LENIS_HERO_GRADIENT_LIGHT}`}
        aria-hidden
      />

      {!reduceEffects && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:48px_48px]"
          aria-hidden
        />
      )}

      {showParticles && (
        <div className="pointer-events-none absolute inset-0 z-[1] opacity-50" aria-hidden="true">
          <Particles
            particleCount={48}
            particleSpread={8}
            speed={0.08}
            particleColors={['#60a5fa', '#a78bfa', '#ffffff']}
            alphaParticles
            particleBaseSize={70}
            disableRotation={false}
            pixelRatio={1.25}
            className="h-full w-full"
          />
        </div>
      )}

      <LenisHeroParallax
        strength={LENIS_HERO_PARALLAX_FG}
        fadeOut
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col px-5 pb-10 text-center max-md:min-h-0 md:min-h-svh md:pb-24"
      >
        <motion.p
          className="w-full shrink-0 pt-[4.25rem] font-semibold tracking-tight sm:pt-[4.75rem] md:pt-[5.25rem]"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AnimatedGradientText
            {...brandGradient}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Cerna Tech
          </AnimatedGradientText>
        </motion.p>

        <div className="flex w-full flex-1 flex-col items-center justify-start pt-10 sm:pt-12 md:justify-center md:pt-0">
          <motion.h1
            className="text-balance w-full leading-tight font-semibold tracking-tight"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            <span className="block text-3xl text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Productos digitales
            </span>
            <AnimatedGradientText
              {...brandGradient}
              className="mt-2 block text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
            >
              listos para producción
            </AnimatedGradientText>
          </motion.h1>

          <motion.p
            className="mt-4 max-w-2xl text-sm text-slate-200 sm:mt-6 sm:text-base md:text-lg"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Desarrollamos sitios web, aplicaciones y software con enfoque tech:
            arquitectura sólida, interfaces rápidas y despliegue confiable.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Link
              to="/contacto"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Iniciar proyecto
            </Link>
            <Link
              to="/servicios"
              className={cn(
                'rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-medium text-white',
                'transition-colors hover:border-white/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white',
              )}
            >
              Ver servicios
            </Link>
          </motion.div>
        </div>
      </LenisHeroParallax>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 z-10 hidden flex-col items-center gap-3 text-white/75 md:flex"
      >
        <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">Desliza</span>
        <span className="h-8 w-px bg-linear-to-b from-white/75 to-transparent" />
      </div>
    </section>
  )
}
