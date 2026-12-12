import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import type { CtaBlock } from '@/data/siteContent'
import { useImmersiveScroll } from '@/hooks/useImmersiveScroll'
import { useScrollScene } from '@/hooks/useScrollScene'
import { cn } from '@/lib/utils'

/**
 * The images drift in opposite directions while the CTA remains reachable.
 */
export function HomeBuildSection({ cta }: { cta: CtaBlock }) {
  const rootRef = useRef<HTMLElement>(null)
  const immersive = useImmersiveScroll()
  useScrollScene(rootRef, { enabled: immersive })

  const secondary = cta.imageSecondary ?? cta.image

  return (
    <section
      ref={rootRef}
      data-header-dark
      className="dark relative overflow-hidden bg-black py-24 text-white md:py-36"
    >
      <div className="mx-auto grid max-w-screen-2xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
            >
              {cta.title}
            </h2>
            <p
              data-reveal
              className="mt-5 text-base text-white/75 md:text-lg md:leading-relaxed"
            >
              {cta.description}
            </p>
            <div className="mt-8 md:mt-10">
              <Link
                to={cta.buttonTo}
                className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-xl px-10')}
              >
                {cta.buttonLabel}
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          <div data-parallax="0.08">
            <div
              className="aspect-[3/4] overflow-hidden rounded-[28px]"
            >
              <img
                src={cta.image}
                alt={cta.imageAlt}
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div
            data-parallax="-0.08"
            className="mt-10 sm:mt-16 lg:mt-24"
          >
            <div
              className="aspect-[3/4] overflow-hidden rounded-[28px]"
            >
              <img
                src={secondary}
                alt={cta.imageSecondaryAlt ?? ''}
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
