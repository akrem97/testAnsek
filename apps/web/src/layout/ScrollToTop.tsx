import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={[
        'fixed bottom-7 left-7 z-[9999] transition-all duration-300',
        visible ? 'opacity-100 visible' : 'opacity-0 invisible',
      ].join(' ')}
    >
      <Button
        size="icon"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-10 h-10 rounded-full bg-brand text-white hover:bg-brand/90 shadow-[0_4px_14px_rgba(245,197,24,0.45)] hover:-translate-y-1 transition-transform"
      >
        <i className="fa fa-arrow-up" />
      </Button>
    </div>
  )
}
