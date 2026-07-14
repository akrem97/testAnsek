import type { ReactNode } from 'react'

interface CarouselProps {
  id: string
  children: ReactNode
  withJs?: boolean
}

export function Carousel({ id, children, withJs = false }: CarouselProps) {
  return (
    <div className={`owl-carousel owl-theme${withJs ? ' js' : ''}`} id={id}>
      {children}
    </div>
  )
}

export function CarouselItem({ children }: { children: ReactNode }) {
  return <div className="item">{children}</div>
}
