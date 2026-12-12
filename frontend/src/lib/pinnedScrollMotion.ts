export function getPinShoulders(height: number, distance: number, touch = false) {
  // A fling can cross the desktop ramp in one or two frames. Give the
  // handoff more room on touch without adding any scroll distance to the pin.
  if (touch) {
    return {
      entry: Math.min(distance / 2, Math.max(96, Math.min(256, height * 0.3))),
      exit: Math.min(distance / 2, Math.max(80, Math.min(224, height * 0.26))),
    }
  }

  return {
    entry: Math.min(distance / 2, Math.max(42, Math.min(120, height * 0.14))),
    exit: Math.min(distance / 2, Math.max(32, Math.min(90, height * 0.1))),
  }
}

function shoulderOffset(scroll: number, width: number, touch: boolean) {
  if (width <= 0 || Math.abs(scroll) >= width) return 0
  const t = 1 - Math.abs(scroll) / width
  // This cubic is also used by the CSS scroll-timeline on touch.
  if (touch) return width * t ** 3 / 6
  // Integrate a smoothstep velocity across the edge. At the hard pin the
  // offset's slope changes by exactly the opposite of the panel's slope.
  return width * t ** 3 * (4 - t) / 16
}

export function getPinnedScrollMotion(
  scroll: number,
  distance: number,
  { entry, exit }: ReturnType<typeof getPinShoulders>,
  touch = false,
) {
  if (distance <= 0) return { offset: 0, progress: 0 }

  const offset = shoulderOffset(scroll, entry, touch) - shoulderOffset(scroll - distance, exit, touch)
  // Trade vertical travel for scene progress at the edges, without changing
  // the total travel or introducing a time-based delay.
  const progress = (Math.min(distance, Math.max(0, scroll)) + offset) / distance
  return { offset, progress }
}
