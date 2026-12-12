import type { ReactNode, Ref } from 'react'
import './pinnedScene.css'

export function PinnedScene({
  spacerRef,
  panelRef,
  stageRef,
  background,
  stageClassName = '',
  children,
}: {
  spacerRef: Ref<HTMLDivElement>
  panelRef: Ref<HTMLDivElement>
  stageRef: Ref<HTMLDivElement>
  background: string
  stageClassName?: string
  children: ReactNode
}) {
  return (
    <div ref={spacerRef} className="pinned-scene relative w-full">
      <div ref={panelRef} className={`pinned-scene-panel relative h-svh w-full overflow-clip ${background}`}>
        <div ref={stageRef} className={`pinned-scene-stage relative h-full w-full ${stageClassName}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
