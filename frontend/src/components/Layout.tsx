import { useEffect, useRef, useState } from 'react'
import { useTheme } from '@/components/theme-provider'
import { Outlet, useLocation } from 'react-router-dom'
import ClickSpark from '@/components/ClickSpark'
import { usePrefersReducedEffects } from '@/hooks/usePrefersReducedEffects'
import { cn } from '@/lib/utils'
import { ScrollToTop } from './ScrollToTop'
import { Footer } from './Footer'
import { Header } from './Header'

const HOME_LOADING_TIMEOUT = 8000

function LayoutShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mainRef = useRef<HTMLElement>(null)
  const [homeReady, setHomeReady] = useState(false)
  const loadingHome = isHome && !homeReady

  useEffect(() => {
    if (!isHome || !mainRef.current) return

    // Load the actual rendered sources (including srcset) even if out of view.
    const images = Array.from(mainRef.current.querySelectorAll('img'))
    for (const image of images) image.loading = 'eager'
    if (homeReady) return

    let active = true
    const finish = () => {
      if (active) setHomeReady(true)
    }
    // A slow or unavailable external image must not keep the site blocked.
    const timeout = window.setTimeout(finish, HOME_LOADING_TIMEOUT)
    void Promise.allSettled([...images.map((image) => image.decode()), document.fonts.ready])
      .then(finish)

    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [isHome, homeReady])

  return (
    <>
      <ScrollToTop />
      <div inert={loadingHome} className="flex min-h-svh w-full flex-col overflow-x-clip">
        <Header />
        <main ref={mainRef} className={cn('w-full flex-1', !isHome && 'pt-[5.25rem]')}>
          <Outlet />
        </main>
        <Footer immersive={isHome} />
      </div>
      {loadingHome && (
        <div
          data-home-loading
          data-lenis-prevent
          role="status"
          className="fixed inset-0 z-[110] grid place-content-center gap-4 bg-slate-950 text-center text-white"
        >
          <span className="font-heading text-2xl font-semibold">Cerna Tech</span>
          <span className="text-sm text-slate-300">Cargando el sitio…</span>
          <span aria-hidden className="mx-auto size-5 rounded-full border-2 border-sky-400/25 border-t-sky-400 motion-safe:animate-spin" />
        </div>
      )}
    </>
  )
}

export function Layout() {
  const { resolvedTheme } = useTheme()
  const reduceEffects = usePrefersReducedEffects()
  const { pathname } = useLocation()
  const sparkColor = resolvedTheme === 'light' ? '#0a0a0a' : '#ffffff'

  return (
    <ClickSpark
      enabled={!reduceEffects && pathname !== '/'}
      sparkColor={sparkColor}
      sparkCount={10}
      sparkRadius={18}
      duration={380}
      className="w-full"
    >
      <LayoutShell />
    </ClickSpark>
  )
}
