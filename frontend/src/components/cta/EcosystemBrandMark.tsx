import type { SolutionCta } from '@/data/siteContent'
import './ecosystemBrand.css'

const logos = {
  atlas: { file: 'ecosystem-atlas.webp', width: 960, height: 271 },
  'ec-construction': { file: 'Construccion.png', width: 1556, height: 1011 },
  'tu-negocio': { file: 'TuNegocio.png', width: 1961, height: 802 },
}

export function EcosystemBrandMark({ brand }: { brand: NonNullable<SolutionCta['brand']> }) {
  const { file, width, height } = logos[brand]
  return (
    <img
      className="ecosystem-brand-mark"
      src={`${import.meta.env.BASE_URL}${file}`}
      alt=""
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  )
}
