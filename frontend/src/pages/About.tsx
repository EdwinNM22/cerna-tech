import { PageContainer } from '@/components/PageContainer'
import { PageBreadcrumbs } from '@/components/marketing/PageBreadcrumbs'
import { ValueCards } from '@/components/marketing/ValueCards'
import { MotionReveal } from '@/components/MotionReveal'
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text'

const values = [
  {
    title: 'Código mantenible',
    text: 'Preferimos claridad sobre atajos. Documentación, tipos en TypeScript y revisiones que facilitan evolucionar sitios y apps.',
  },
  {
    title: 'Rendimiento real',
    text: 'Una página web lenta pierde clientes. Medimos carga, optimizamos recursos y aplicamos animaciones solo cuando aportan claridad y confianza.',
  },
  {
    title: 'Comunicación',
    text: 'Informes breves, avances periódicos y lenguaje accesible para equipos de negocio y técnicos.',
  },
  {
    title: 'Seguridad básica bien hecha',
    text: 'HTTPS, validación en servidor, permisos mínimos y buenas prácticas antes de funciones avanzadas.',
  },
]

export function About() {
  return (
    <PageContainer className="pb-10">
      <PageBreadcrumbs
        items={[
          { label: 'Inicio', to: '/' },
          { label: 'Sobre nosotros' },
        ]}
      />
      <header className="mb-14 max-w-3xl">
        <p className="text-sm font-medium text-primary">Sobre nosotros</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
          <AnimatedGradientText colorFrom="#0ea5e9" colorTo="#6366f1">
            Cerna Tech
          </AnimatedGradientText>{' '}
          y el desarrollo digital
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Somos una empresa de desarrollo de software enfocada en presencia
          digital, productos web y aplicaciones móviles. Unimos diseño,
          ingeniería y operación para entregar soluciones estables y escalables.
        </p>
      </header>

      <MotionReveal className="mb-16">
        <h2 className="text-2xl font-semibold">Valores</h2>
        <div className="mt-6">
          <ValueCards items={values} />
        </div>
      </MotionReveal>
    </PageContainer>
  )
}