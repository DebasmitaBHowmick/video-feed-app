import { useRef } from "react"

export const useDrag = (onMinimize: () => void) => {
  const startY = useRef(0)

  // TOUCH
  const onTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientY - startY.current
    if (diff > 120) onMinimize()
  }

  // MOUSE
  const onMouseDown = (e: React.MouseEvent) => {
    startY.current = e.clientY
  }

  const onMouseUp = (e: React.MouseEvent) => {
    const diff = e.clientY - startY.current
    if (diff > 120) onMinimize()
  }


  return {
    onTouchStart,
    onTouchEnd,
    onMouseDown,
    onMouseUp,
  }
}
