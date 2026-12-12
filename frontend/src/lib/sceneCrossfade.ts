/** The transition straddles the step boundary, leaving room to read each scene. */
export function getSceneBlend(progress: number, steps: number) {
  const position = Math.min(steps - 0.5, Math.max(0.5, progress * steps))
  const from = Math.floor(position - 0.5)
  const to = Math.min(from + 1, steps - 1)
  const t = Math.min(1, Math.max(0, (position - from - 0.75) * 2))
  return { from, to, mix: from === to ? 0 : t * t * (3 - 2 * t) }
}
