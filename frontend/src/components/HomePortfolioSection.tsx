import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import AccordionGallery from '@/components/AccordionGallery'
import { PinnedScene } from '@/components/PinnedScene'
import { useImmersiveScroll } from '@/hooks/useImmersiveScroll'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { usePinnedScrollSteps } from '@/hooks/usePinnedScrollSteps'
import { serviceGalleryItems } from '@/data/accordionGalleryItems'

/** Scroll que consume cada panel (en alturas de viewport). */
const PORTFOLIO_STEP_VH = 0.42

export function HomePortfolioSection() {
  const spacerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const immersive = useImmersiveScroll()
  const portrait = useMediaQuery('(max-width: 767px) and (orientation: portrait)')

  const { step } = usePinnedScrollSteps(spacerRef, panelRef, stageRef, {
    enabled: immersive,
    steps: serviceGalleryItems.length,
    stepVh: PORTFOLIO_STEP_VH,
  })

  if (!immersive) {
    return (
      <section className="border-b border-border bg-background px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-balance">
            Soluciones que desarrollamos
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {serviceGalleryItems.map((item, index) => {
              const Tile = item.link ? 'a' : 'figure'
              return (
                <li key={item.label} className={index === 0 ? 'col-span-2 md:col-span-1' : ''}>
                  <Tile
                    href={item.link}
                    className="relative flex aspect-[5/4] items-end overflow-hidden rounded-xl bg-slate-950 p-3 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:aspect-video sm:p-5"
                  >
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" aria-hidden="true" />
                    {item.link ? (
                      <span className="relative text-sm font-semibold sm:text-base">{item.label}</span>
                    ) : (
                      <figcaption className="relative text-sm font-semibold sm:text-base">{item.label}</figcaption>
                    )}
                  </Tile>
                </li>
              )
            })}
          </ul>
          <Link to="/servicios" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
            Ver todos los servicios <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="relative isolate w-full overflow-clip border-b border-border">
      <PinnedScene
        spacerRef={spacerRef}
        panelRef={panelRef}
        stageRef={stageRef}
        background="bg-background"
        stageClassName="flex flex-col"
      >
        <div className={portrait
          ? 'shrink-0 px-4 pt-[4.5rem] pb-3'
          : 'pointer-events-none absolute inset-x-0 top-0 z-20 bg-linear-to-b from-background via-background/70 to-transparent px-6 pt-24 pb-16 [@media(max-height:520px)]:pt-[4.5rem] [@media(max-height:520px)]:pb-8 md:px-8'}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 hidden font-mono text-xs tracking-[0.28em] text-primary uppercase md:block [@media(max-height:520px)]:hidden">
              Portafolio
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-foreground md:text-4xl lg:text-5xl [@media(max-height:520px)]:text-2xl">
              Soluciones que desarrollamos
            </h2>
            <p
              className={`mt-2 text-sm text-muted-foreground transition-opacity duration-200 [@media(max-height:520px)]:hidden md:text-base ${step > 0 ? 'opacity-0' : ''}`}
              aria-hidden={step > 0}
            >
              Desliza para recorrer las soluciones.
            </p>
          </div>
        </div>

        <div className={`relative min-h-0 flex-1 ${portrait ? 'px-4 [contain:layout]' : ''}`}>
          <AccordionGallery
            items={serviceGalleryItems}
            defaultIndex={0}
            activeIndex={step}
            immersive={!portrait}
            fillContainer
            orientation={portrait ? 'vertical' : 'horizontal'}
            expandRatio={portrait ? 0.6 : 0.58}
            gap={6}
            radius={12}
            accentColor="#60a5fa"
            overlayColor="#020617"
            trigger="none"
            parallax={portrait ? 0 : 0.2}
            tilt={0}
            grayscale={false}
            duration={portrait ? 0.24 : 0.32}
          />
        </div>

        <ol
          aria-hidden
          className={`${portrait ? 'hidden' : 'flex'} pointer-events-none absolute top-1/2 right-6 z-30 -translate-y-1/2 flex-col items-end gap-3 rounded-2xl bg-black/65 p-4 lg:right-10`}
        >
          {serviceGalleryItems.map((item, i) => (
            <li
              key={item.label}
              className={`flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.2em] text-white uppercase transition-opacity duration-200 ${i === step ? 'opacity-100' : 'opacity-55'}`}
            >
              <span className={`hidden transition-opacity duration-200 xl:inline ${i === step ? 'opacity-100' : 'opacity-0'}`}>
                {item.label}
              </span>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span className={`h-px w-8 origin-right bg-white transition-transform duration-200 ${i === step ? 'scale-x-100' : 'scale-x-50'}`} />
            </li>
          ))}
        </ol>

        <div className={portrait
          ? 'flex shrink-0 items-center justify-between gap-3 px-4 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]'
          : 'absolute right-6 bottom-8 z-30 lg:right-10 lg:bottom-10'}
        >
          {portrait && (
            <span className="font-mono text-xs tabular-nums text-muted-foreground" aria-hidden="true">
              {String(step + 1).padStart(2, '0')} / {String(serviceGalleryItems.length).padStart(2, '0')}
            </span>
          )}
          <Link
            to="/servicios"
            className={portrait
              ? 'inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2'
              : 'group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-black/65 pr-3 pl-5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-slate-950'}
          >
            Ver todos los servicios <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PinnedScene>
    </section>
  )
}
