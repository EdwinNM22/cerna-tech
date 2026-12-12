import { EcosystemScrollStack } from '@/components/cta/EcosystemScrollStack'
import { cn } from '@/lib/utils'

type SolutionEcosystemSectionProps = {
  className?: string
}

export function SolutionEcosystemSection({
  className,
}: SolutionEcosystemSectionProps) {
  return (
    <section
      id="ecosistema"
      data-header-dark
      className={cn(
        'dark relative overflow-clip bg-black py-0',
        className,
      )}
    >
      <EcosystemScrollStack />
    </section>
  )
}
